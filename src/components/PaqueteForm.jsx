// src/components/PaqueteForm.jsx
import { useState } from 'react'
import MapPicker from './MapPicker.jsx'

export default function PaqueteForm({ onAdd }) {
  const [form, setForm] = useState({
    guia: '', remitente: '', destinatario: '', dimensiones: '', estado: 'Creado', coords: null
  })

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = e => {
    e.preventDefault()
    if (!form.guia || !form.remitente || !form.destinatario) return
    // Validar coordenadas opcionalmente:
    if (form.coords && !isValidCoords(form.coords)) return
    onAdd({ ...form })
    setForm({ guia: '', remitente: '', destinatario: '', dimensiones: '', estado: 'Creado', coords: null })
  }

  return (
    <form onSubmit={submit} className="grid gap-3 rounded-lg border bg-white p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input className="input" placeholder="N° Guía" name="guia" value={form.guia} onChange={handle}/>
        <input className="input" placeholder="Remitente" name="remitente" value={form.remitente} onChange={handle}/>
        <input className="input" placeholder="Destinatario" name="destinatario" value={form.destinatario} onChange={handle}/>
        <input className="input" placeholder="Dimensiones" name="dimensiones" value={form.dimensiones} onChange={handle}/>
      </div>

      {/* NUEVO: Picker de ubicación */}
      <MapPicker value={form.coords} onChange={(coords) => setForm(prev => ({ ...prev, coords }))} />

      <button className="btn-primary self-start">Agregar paquete</button>
    </form>
  )
}

function isValidCoords(coords) {
  const [lat, lng] = coords
  return (
    Number.isFinite(lat) && Number.isFinite(lng) &&
    lat >= -90 && lat <= 90 &&
    lng >= -180 && lng <= 180
  )
}
