import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import ExperimentForm from './pages/ExperimentForm'

export default function App() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, Arial', margin: 24 }}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experiments/new" element={<ExperimentForm />} />
      </Routes>
    </div>
  )
}
