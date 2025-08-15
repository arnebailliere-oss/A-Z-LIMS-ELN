import { useEffect, useState } from 'react'
import api from '../lib/api'

export default function Projects() {
  const [items, setItems] = useState<any[]>([])
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')

  async function load() {
    const res = await api.get('/projects?page=1&pageSize=50')
    setItems(res.data.items)
  }

  async function create() {
    if (!name) return
    await api.post('/projects', { name, description: desc })
    setName(''); setDesc('')
    load()
  }

  useEffect(() => { load() }, [])

  return (
    <div>
      <h1>Projects</h1>
      <div>
        <input placeholder="Project name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} />
        <button onClick={create}>Add</button>
      </div>
      <ul>
        {items.map(p => <li key={p.id}>{p.name}</li>)}
      </ul>
    </div>
  )
}
