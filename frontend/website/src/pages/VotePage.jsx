import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { fetchCandidates, submitVote } from '../services/api'

export default function VotePage() {
  const { user, isAuthenticated, updateUser } = useAuth()
  const [candidates, setCandidates] = useState([])
  const [selected, setSelected] = useState(null)
  const [hasVoted, setHasVoted] = useState(Boolean(user?.hasVoted))
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated || !user?.token) {
      setLoading(false)
      return
    }

    let isMounted = true

    const loadCandidates = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchCandidates(user.token)
        if (!isMounted) return
        setCandidates(data)
        setHasVoted(Boolean(user.hasVoted))
      } catch (err) {
        if (!isMounted) return
        setError(err.message)
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadCandidates()

    return () => {
      isMounted = false
    }
  }, [isAuthenticated, user])

  const selectedCandidate = useMemo(
    () => candidates.find((candidate) => candidate._id === selected),
    [candidates, selected],
  )

  const handleSubmit = () => {
    if (!selected || !user) return
    setConfirmOpen(true)
  }

  const handleConfirm = async () => {
    if (!user || !selected) return
    setConfirmOpen(false)

    try {
      await submitVote(selected, user.token)
      setHasVoted(true)
      setError(null)
      updateUser({ hasVoted: true })
    } catch (err) {
      setError(err.message)
    }
  }

  const handleCancel = () => {
    setConfirmOpen(false)
  }

  if (!isAuthenticated) {
    return (
      <div className="panel compactPanel">
        <span className="eyebrow">Authentication required</span>
        <h2>Login to vote</h2>
        <p>
          You need to <Link to="/login" className="textLink">sign in</Link> to cast a vote.
        </p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="panel compactPanel">
        <span className="eyebrow">Preparing ballot</span>
        <h2>Loading candidates</h2>
        <p>Please wait while we fetch the latest data from the server.</p>
      </div>
    )
  }

  if (!candidates.length) {
    return (
      <div className="panel compactPanel">
        <span className="eyebrow">Ballot unavailable</span>
        <h2>No candidates available</h2>
        <p>Ask an admin to add candidates before voting begins.</p>
      </div>
    )
  }

  return (
    <>
      <div className="panel widePanel immersivePanel">
        <div className="voteHeader">
          <div>
            <span className="eyebrow">Live ballot</span>
            <h2>Cast your vote</h2>
            <p style={{ marginTop: '0.9rem' }}>Select one candidate below and submit your ballot when you are ready.</p>
          </div>

          <aside className="statusPanel">
            <strong>{hasVoted ? 'Ballot submitted' : 'Voting open'}</strong>
            <p>
              {hasVoted
                ? 'Your vote is already recorded. You cannot submit another ballot.'
                : 'Choose carefully before confirming. Each account can vote only once.'}
            </p>
          </aside>
        </div>

        {error ? (
          <div className="formMessage error">
            <strong>Error:</strong> {error}
          </div>
        ) : null}

        <div className="voteGrid">
          {candidates.map((candidate) => {
            const isSelected = selected === candidate._id
            return (
              <button
                key={candidate._id}
                type="button"
                className={`card ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelected(candidate._id)}
                disabled={hasVoted}
              >
                <input
                  name="vote"
                  type="radio"
                  value={candidate._id}
                  checked={isSelected}
                  readOnly
                />
                <div className="cardBody">
                  {candidate.party ? <span className="cardEyebrow">{candidate.party}</span> : null}
                  <h3>{candidate.name}</h3>
                  <p>{candidate.tagline}</p>
                </div>
              </button>
            )
          })}
        </div>

        {selectedCandidate && !hasVoted ? (
          <div className="candidateSummary">
            <span className="eyebrow">Current selection</span>
            <h3>{selectedCandidate.name}</h3>
            <p>{selectedCandidate.tagline}</p>
          </div>
        ) : null}

        {hasVoted ? (
          <div className="formMessage success">
            <strong>Vote submitted!</strong> You selected{' '}
            <span className="highlight">{selectedCandidate?.name || 'your chosen candidate'}</span>.
          </div>
        ) : null}

        <div className="buttonRow">
          <button
            className="primary"
            type="button"
            onClick={handleSubmit}
            disabled={!selected || hasVoted}
          >
            Submit vote
          </button>
        </div>
      </div>

      {confirmOpen ? (
        <div className="modalOverlay" onClick={handleCancel}>
          <div
            className="modal"
            onClick={(event) => {
              event.stopPropagation()
            }}
          >
            <h3>Confirm your vote</h3>
            <p>
              Are you sure you want to cast your vote for{' '}
              <span className="highlight">{selectedCandidate?.name}</span>?
            </p>
            <div className="buttonRow">
              <button className="primary" type="button" onClick={handleConfirm}>
                Confirm
              </button>
              <button className="secondary" type="button" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
