export default function PaquetesTable({ data, onChangeStatus }) {
  return (
    <div className="card overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="text-left text-neutral-600">
          <tr>
            <th className="p-2">N° Guía</th>
            <th className="p-2">Remitente</th>
            <th className="p-2">Destinatario</th>
            <th className="p-2">Estado</th>
            <th className="p-2">Ubicación</th>
            <th className="p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {data.map(p => (
            <tr key={p.guia} className="border-t">
              <td className="p-2">{p.guia}</td>
              <td className="p-2">{p.remitente}</td>
              <td className="p-2">{p.destinatario}</td>
              <td className="p-2"><span className="chip">{p.estado}</span></td>
              <td className="p-2">
                {Array.isArray(p.coords) ? `${p.coords[0].toFixed(4)}, ${p.coords[1].toFixed(4)}` : '—'}
              </td>
              <td className="p-2">
                <button
                  onClick={() => onChangeStatus?.(p.guia)}
                  className="rounded-lg border px-3 py-1 hover:bg-neutral-50"
                >
                  Cambiar estado
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
