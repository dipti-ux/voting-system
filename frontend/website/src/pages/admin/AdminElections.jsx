import { useEffect, useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { fetchResults, addCandidate, deleteCandidate } from '../../services/api' // fetchResults gets candidates

export default function AdminElections() {
  const { user } = useAuth()
  const [candidates, setCandidates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  const [name, setName] = useState('')
  const [party, setParty] = useState('')
  const [tagline, setTagline] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const loadCandidates = async () => {
    try {
      setLoading(true)
      const data = await fetchResults(user.token)
      setCandidates(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user?.token) loadCandidates()
  }, [user])

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!name.trim()) return
    setIsSubmitting(true)
    setError(null)

    try {
      await addCandidate({ name, party, tagline }, user.token)
      setName('')
      setParty('')
      setTagline('')
      await loadCandidates()
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this candidate?')) return
    try {
      await deleteCandidate(id, user.token)
      await loadCandidates()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="adminContent">
      <h3>Manage Elections</h3>
      <p>Add and remove candidates from the active election cycle.</p>

      {error ? <div className="formMessage error">{error}</div> : null}

      <div className="adminFormsGrid" style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)', marginTop: '2rem' }}>
        <div className="panel compactPanel" style={{ margin: 0 }}>
          <h4>Add New Candidate</h4>
          <form className="authForm" onSubmit={handleAdd} style={{ marginTop: '1rem' }}>
            <div className="formGroup">
              <label htmlFor="name">Candidate Name *</label>
              <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Jane Doe" />
            </div>
            <div className="formGroup">
              <label htmlFor="party">Party / Affiliation</label>
              <input type="text" id="party" value={party} onChange={(e) => setParty(e.target.value)} placeholder="Independent" />
            </div>
            <div className="formGroup">
              <label htmlFor="tagline">Tagline</label>
              <input type="text" id="tagline" value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder="A better future!" />
            </div>
            <button className="primary fullWidth" disabled={isSubmitting || !name.trim()}>
              {isSubmitting ? 'Creating...' : 'Create Candidate'}
            </button>
          </form>
        </div>

        <div>
          <h4>Current Candidates</h4>
          {loading ? (
            <p>Loading...</p>
          ) : candidates.length === 0 ? (
            <div className="infoCard" style={{ marginTop: '1rem' }}><p>No candidates have been added yet.</p></div>
          ) : (
            <div className="timelineGrid" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
              {candidates.map(c => (
                <article key={c._id} className="timelineCard" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: 0, padding: '1rem 1.5rem' }}>
                  <div>
                    <strong>{c.name}</strong> {c.party && <span style={{opacity: 0.7}}>({c.party})</span>}
                    <p style={{margin: '0.2rem 0 0', fontSize: '0.9rem'}}>{c.tagline}</p>
                  </div>
                  <button type="button" className="secondary" onClick={() => handleDelete(c._id)} style={{ borderColor: 'var(--error-color)', color: 'var(--error-color)'}}>
                    Delete
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
