const STORAGE_KEYS = {
  users: 'securevote_mock_users',
  elections: 'securevote_mock_elections',
  votes: 'securevote_mock_votes',
}

function read(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function uuid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  // fallback
  return Math.random().toString(16).slice(2) + Date.now().toString(16)
}

function ensureInitialData() {
  if (!read(STORAGE_KEYS.users)) {
    write(STORAGE_KEYS.users, [
      {
        id: uuid(),
        email: 'admin@example.com',
        password: 'admin',
        role: 'admin',
      },
      {
        id: uuid(),
        email: 'voter@example.com',
        password: 'voter',
        role: 'voter',
      },
    ])
  }

  if (!read(STORAGE_KEYS.elections)) {
    write(STORAGE_KEYS.elections, [
      {
        id: uuid(),
        title: 'Student Council 2026',
        description: 'Select your representatives for the upcoming year.',
        startsAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
        endsAt: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(),
        candidates: [
          { id: uuid(), name: 'BJP', tagline: 'A voice for the people' },
          { id: uuid(), name: 'Congress', tagline: 'Innovation & progress' },
          { id: uuid(), name: 'AAP', tagline: 'Fairness and transparency' },
        ],
      },
    ])
  }

  if (!read(STORAGE_KEYS.votes)) {
    write(STORAGE_KEYS.votes, [])
  }
}

function getUsers() {
  ensureInitialData()
  return read(STORAGE_KEYS.users) || []
}

export function getElections() {
  ensureInitialData()
  return read(STORAGE_KEYS.elections) || []
}

function getVotes() {
  ensureInitialData()
  return read(STORAGE_KEYS.votes) || []
}

function saveUsers(users) {
  write(STORAGE_KEYS.users, users)
}

function saveVotes(votes) {
  write(STORAGE_KEYS.votes, votes)
}

export function register({ email, password, role = 'voter' }) {
  const normalized = email.trim().toLowerCase()
  const users = getUsers()
  if (users.some((user) => user.email === normalized)) {
    throw new Error('Email already registered')
  }

  const newUser = {
    id: uuid(),
    email: normalized,
    password,
    role,
  }

  saveUsers([...users, newUser])
  return { ...newUser, password: undefined }
}

export function login({ email, password }) {
  const normalized = email.trim().toLowerCase()
  const users = getUsers()
  const match = users.find((user) => user.email === normalized && user.password === password)

  if (!match) {
    throw new Error('Invalid credentials')
  }

  return { ...match, password: undefined }
}

export function getElectionById(id) {
  const elections = getElections()
  return elections.find((e) => e.id === id) || null
}

export function submitVote({ userId, electionId, candidateId }) {
  const election = getElectionById(electionId)
  if (!election) throw new Error('Election not found')

  const now = new Date().toISOString()
  if (now < election.startsAt || now > election.endsAt) {
    throw new Error('Election is not active')
  }

  const votes = getVotes()
  const existing = votes.find((v) => v.userId === userId && v.electionId === electionId)
  if (existing) {
    throw new Error('You have already voted in this election')
  }

  const candidate = election.candidates.find((c) => c.id === candidateId)
  if (!candidate) {
    throw new Error('Candidate not found')
  }

  const vote = {
    id: uuid(),
    userId,
    electionId,
    candidateId,
    createdAt: now,
  }

  saveVotes([...votes, vote])
  return vote
}

export function getResults(electionId) {
  const election = getElectionById(electionId)
  if (!election) return null

  const votes = getVotes().filter((v) => v.electionId === electionId)
  const counts = election.candidates.map((candidate) => ({
    ...candidate,
    votes: votes.filter((v) => v.candidateId === candidate.id).length,
  }))

  return {
    election,
    counts,
    total: votes.length,
  }
}

export function getUserVote(userId, electionId) {
  const votes = getVotes()
  return votes.find((v) => v.userId === userId && v.electionId === electionId) || null
}

export function getUserVotes(userId) {
  const votes = getVotes()
  return votes.filter((v) => v.userId === userId)
}

const API = "http://localhost:5000/api";

export const loginUser = async (data) => {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });
  return res.json();
};