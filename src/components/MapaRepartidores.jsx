// src/components/MapaRepartidores.jsx
import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})
L.Marker.prototype.options.icon = DefaultIcon

function FitBounds({ markers }) {
  const map = useMap()
  useEffect(() => {
    if (!markers?.length) return
    const bounds = L.latLngBounds(markers.map(m => m.coords))
    map.fitBounds(bounds.pad(0.2)) // pequeño padding visual
  }, [markers, map])
  return null
}

export default function MapaRepartidores({ markers = [] }) {
  const defaultCenter = [4.68, -74.06] // Bogotá aprox., por si no hay marcadores

  return (
    <div className="card">
      <h2 className="mb-2 text-base font-semibold">Repartidores</h2>

      <MapContainer
        center={defaultCenter}
        zoom={12}
        className="h-80 w-full rounded-lg"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {/* Ajusta encuadre al cambiar markers */}
        <FitBounds markers={markers} />

        {markers.map(m => (
          <Marker key={m.id} position={m.coords}>
            <Popup>{m.nombre}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
