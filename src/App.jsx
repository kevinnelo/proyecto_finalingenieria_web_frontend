// src/App.jsx
import { Routes, Route, NavLink } from 'react-router-dom'
import AdminDashboard from './pages/AdminDashboard.jsx'
import PaginaRastreo from './pages/PaginaRastreo.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="border-b bg-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
          <h1 className="text-lg font-semibold">LogiTrack</h1>
          <div className="flex gap-3">
            <NavLink className="px-3 py-1.5 rounded-lg hover:bg-neutral-100" to="/admin">Admin</NavLink>
            <NavLink className="px-3 py-1.5 rounded-lg hover:bg-neutral-100" to="/rastreo">Rastreo</NavLink>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-4">
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/rastreo" element={<PaginaRastreo />} />
          <Route path="*" element={<PaginaRastreo />} />
        </Routes>
      </main>
    </div>
  )
}
