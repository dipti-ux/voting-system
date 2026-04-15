import { useEffect, useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { fetchResults } from '../../services/api'

export default function AdminResults() {
  const { user } = useAuth()
  const [results, setResults] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?.token) {
      setLoading(false)
      return
    }

    let isMounted = true

    const loadResults = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchResults(user.token)
        if (!isMounted) return
        setResults(data)
      } catch (err) {
        if (!isMounted) return
        setError(err.message)
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadResults()

    return () => {
      isMounted = false
    }
  }, [user])

  return (
    <div className="adminContent">
      <h3>Election Results</h3>
      <p>Current vote totals from the server.</p>

      {loading ? <p>Loading results...</p> : null}
      {error ? <div className="formMessage error">{error}</div> : null}
      {!loading && !error && results.length === 0 ? <p>No candidates configured.</p> : null}

      {results.length > 0 ? (
        <div className="resultGrid">
          <article className="resultCard">
            <h3>Summary</h3>
            <p>Total votes: {results.reduce((sum, candidate) => sum + candidate.votes, 0)}</p>
          </article>

          <table className="resultsTable">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Party</th>
                <th>Votes</th>
              </tr>
            </thead>
            <tbody>
              {results.map((candidate) => (
                <tr key={candidate._id}>
                  <td>{candidate.name}</td>
                  <td>{candidate.party || '-'}</td>
                  <td>{candidate.votes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  )
}
