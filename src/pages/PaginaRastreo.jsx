// src/pages/PaginaRastreo.jsx
import { useState } from 'react'
import FormularioRastreo from '../components/FormularioRastreo.jsx'
import EstadoPaquete from '../components/EstadoPaquete.jsx'
import MapaRastreo from '../components/MapaRastreo.jsx'

const STORAGE_KEY = 'paquetes'

export default function PaginaRastreo() {
  const [pkg, setPkg] = useState(null)

  const buscar = (guia) => {
    const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    // Consejo: normaliza (trim y mayúsculas iguales si aplica)
    const g = guia.trim()
    const encontrado = list.find(p => (p.guia || '').trim() === g)
    setPkg(encontrado || null)
  }

  return (
    <div className="grid gap-4">
      <FormularioRastreo onBuscar={buscar} />
      {pkg && (
        <>
          <EstadoPaquete pkg={pkg} />
          {Array.isArray(pkg.coords)
            ? <MapaRastreo coords={pkg.coords} guia={pkg.guia}/>
            : <div className="card text-sm text-neutral-600">Este paquete no tiene ubicación registrada.</div>
          }
        </>
      )}
    </div>
  )
}
