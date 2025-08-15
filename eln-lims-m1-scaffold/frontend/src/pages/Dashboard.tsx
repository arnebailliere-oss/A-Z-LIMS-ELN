import { useEffect, useState } from 'react'
import api from '../lib/api'
import { Link, useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const [recent, setRecent] = useState<any[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get('/experiments?page=1&pageSize=5')
        setRecent(res.data.items)
      } catch {
        navigate('/login')
      }
    }
    load()
  }, [])

  return (
    <div>
      <h1>Dashboard</h1>
      <p><Link to="/experiments/new">New Experiment</Link> • <Link to="/projects">Projects</Link></p>
      <h3>Recent Experiments</h3>
      <ul>
        {recent.map(r => <li key={r.id}>{r.title} — {new Date(r.createdAt).toLocaleString()}</li>)}
      </ul>
    </div>
  )
}
