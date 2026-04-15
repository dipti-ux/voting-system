const API_BASE = import.meta.env.VITE_API_URL || '/api'

async function request(path, options = {}) {
  const { token, body, headers, ...rest } = options

  const response = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { authorization: token } : {}),
      ...headers,
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || data.error || 'Request failed')
  }

  return data
}

export function registerUser(payload) {
  return request('/auth/register', {
    method: 'POST',
    body: payload,
  })
}

export function loginUser(payload) {
  return request('/auth/login', {
    method: 'POST',
    body: payload,
  })
}

export function fetchCandidates(token) {
  return request('/vote/candidates', {
    method: 'GET',
    token,
  })
}

export function submitVote(candidateId, token) {
  return request(`/vote/vote/${candidateId}`, {
    method: 'POST',
    token,
  })
}

export function fetchResults(token) {
  return request('/admin/results', {
    method: 'GET',
    token,
  })
}

export function addCandidate(payload, token) {
  return request('/admin/candidates', {
    method: 'POST',
    body: payload,
    token,
  })
}

export function deleteCandidate(candidateId, token) {
  return request(`/admin/candidates/${candidateId}`, {
    method: 'DELETE',
    token,
  })
}
