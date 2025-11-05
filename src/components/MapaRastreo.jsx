// src/components/MapaRastreo.jsx
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})
L.Marker.prototype.options.icon = DefaultIcon

export default function MapaRastreo({ coords, guia }) {
  return (
    <div className="card">
      <h2 className="mb-2 text-base font-semibold">Ubicación del paquete</h2>
      <MapContainer center={coords} zoom={13} className="h-80 w-full rounded-lg">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                   attribution="&copy; OpenStreetMap contributors" />
        <Marker position={coords}><Popup>Guía {guia}</Popup></Marker>
      </MapContainer>
    </div>
  )
}
