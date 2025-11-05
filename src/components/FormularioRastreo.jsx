// src/components/FormularioRastreo.jsx
import { useState } from 'react'

export default function FormularioRastreo({ onBuscar }) {
  const [guia, setGuia] = useState('')
  return (
    <div className="card flex items-center gap-2">
      <input className="input" placeholder="Ingresa N° de guía"
             value={guia} onChange={e => setGuia(e.target.value)} />
      <button onClick={() => guia && onBuscar(guia)} className="btn-primary">Buscar</button>
    </div>
  )
}

