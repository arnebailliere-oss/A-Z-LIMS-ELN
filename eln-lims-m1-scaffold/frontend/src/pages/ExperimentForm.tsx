import { useEffect, useState } from 'react'
import api from '../lib/api'
import FilePreview from '../components/FilePreview'
import ChartPreview from '../components/ChartPreview'
import { useNavigate } from 'react-router-dom'

export default function ExperimentForm() {
  const [projects, setProjects] = useState<any[]>([])
  const [samples, setSamples] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState('')
  const [projectId, setProjectId] = useState('')
  const [sampleIds, setSampleIds] = useState<string[]>([])
  const [series, setSeries] = useState<{labels: string[], values: number[]}>()
  const [file, setFile] = useState<File|null>(null)
  const [fileData, setFileData] = useState<string>('')
  const navigate = useNavigate()

  useEffect(() => {
    async function load() {
      const pr = await api.get('/projects?page=1&pageSize=100')
      setProjects(pr.data.items)
      // primitive sample loader via experiments endpoint samples relation is not exposed; mocking
      // In real app: add /samples API. For now: no list; allow link later.
    }
    load()
  }, [])

  function parseSeries(s: string) {
    // comma-separated numbers -> t0..tn
    const parts = s.split(',').map(x=>parseFloat(x.trim())).filter(x=>!isNaN(x))
    setSeries({ labels: parts.map((_,i)=>'t'+i), values: parts })
  }

  async function submit() {
    const res = await api.post('/experiments', { title, notes, projectId, sampleIds, series })
    const exp = res.data
    if (file && fileData) {
      await api.post('/uploads/direct', {
        experimentId: exp.id,
        filename: file.name,
        contentType: file.type,
        dataBase64: fileData
      })
    }
    navigate('/')
  }

  return (
    <div>
      <h1>New Experiment</h1>
      <div>
        <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      </div>
      <div>
        <textarea placeholder="Notes" value={notes} onChange={e=>setNotes(e.target.value)} />
      </div>
      <div>
        <select value={projectId} onChange={e=>setProjectId(e.target.value)}>
          <option value="">Select project</option>
          {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </div>
      <div style={{ marginTop: 8 }}>
        <input placeholder="Numeric series (e.g., 0,2,5,9)" onBlur={e=>parseSeries(e.target.value)} />
        <ChartPreview series={series} />
      </div>
      <div style={{ marginTop: 8 }}>
        <input type="file" onChange={e=>setFile(e.target.files?.[0] || null)} />
        <FilePreview file={file} onDataUrl={setFileData} />
      </div>
      <button style={{ marginTop: 12 }} onClick={submit} disabled={!title || !projectId}>Create</button>
    </div>
  )
}
