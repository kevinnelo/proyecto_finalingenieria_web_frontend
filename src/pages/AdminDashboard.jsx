// src/pages/AdminDashboard.jsx
import { useEffect, useMemo, useState } from 'react'
import PaqueteForm from '../components/PaqueteForm.jsx'
import PaquetesTable from '../components/PaquetesTable.jsx'
import MapaRepartidores from '../components/MapaRepartidores.jsx'

const STORAGE_KEY = 'paquetes'

export default function AdminDashboard() {
  const [paquetes, setPaquetes] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(paquetes))
  }, [paquetes])

  const onAdd = (nuevo) => setPaquetes(prev => [nuevo, ...prev])

  const onChangeStatus = (guia) => {
    const orden = ['Creado', 'En ruta', 'Entregado']
    setPaquetes(prev => prev.map(p => {
      if (p.guia !== guia) return p
      const i = Math.max(0, orden.indexOf(p.estado))
      return { ...p, estado: orden[(i + 1) % orden.length] }
    }))
  }

  // Construye marcadores a partir de paquetes con coords
  const markers = useMemo(() => {
    return paquetes
      .filter(p => Array.isArray(p.coords))               // solo los que tienen ubicación
      .map(p => ({
        id: p.guia,                                       // id único
        nombre: `${p.destinatario} (${p.estado})`,        // texto en popup
        coords: p.coords                                  // [lat, lng]
      }))
  }, [paquetes])

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2 grid gap-4">
        <PaqueteForm onAdd={onAdd}/>
        <PaquetesTable data={paquetes} onChangeStatus={onChangeStatus}/>
      </div>
      {/* PASA LOS MARCADORES AL MAPA */}
      <MapaRepartidores markers={markers}/>
    </div>
  )
}
