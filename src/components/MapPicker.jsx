// src/components/MapPicker.jsx
import { useState } from 'react'
import { MapContainer, TileLayer, Marker, useMapEvents, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})
L.Marker.prototype.options.icon = DefaultIcon

function ClickHandler({ setPosition }) {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng])
    },
  })
  return null
}

export default function MapPicker({ value, onChange, center = [4.68, -74.06], zoom = 12 }) {
  const [pos, setPos] = useState(value || null)

  const setPosition = (coords) => {
    setPos(coords)
    onChange?.(coords)
  }

  return (
    <div className="rounded-lg border bg-white p-3">
      <div className="mb-2 flex items-center justify-between">
        <strong className="text-sm">Selecciona ubicación</strong>
        <button
          type="button"
          className="rounded-lg border px-2 py-1 text-sm hover:bg-neutral-50"
          onClick={() => {
            if (!navigator.geolocation) return
            navigator.geolocation.getCurrentPosition(
              ({ coords }) => setPosition([coords.latitude, coords.longitude]),
              (err) => console.error(err),
              { enableHighAccuracy: true, timeout: 5000 }
            )
          }}
        >
          Usar mi ubicación
        </button>
      </div>

      <MapContainer center={pos || center} zoom={zoom} className="h-64 w-full rounded-lg">
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <ClickHandler setPosition={setPosition} />
        {pos && (
          <Marker position={pos}>
            <Popup>Última ubicación del repartidor</Popup>
          </Marker>
        )}
      </MapContainer>

      <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
        <input
          className="input"
          placeholder="Latitud"
          value={pos ? pos[0] : ''}
          onChange={(e) => {
            const lat = parseFloat(e.target.value)
            if (Number.isFinite(lat) && pos) setPosition([lat, pos[1]])
            else if (Number.isFinite(lat)) setPosition([lat, -74.06])
          }}
        />
        <input
          className="input"
          placeholder="Longitud"
          value={pos ? pos[1] : ''}
          onChange={(e) => {
            const lng = parseFloat(e.target.value)
            if (Number.isFinite(lng) && pos) setPosition([pos[0], lng])
            else if (Number.isFinite(lng)) setPosition([4.68, lng])
          }}
        />
      </div>
    </div>
  )
}
