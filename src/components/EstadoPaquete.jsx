export default function EstadoPaquete({ pkg }) {
  const steps = ['Creado', 'En ruta', 'Entregado']

  const getStepClass = (step) => {
    const currentIndex = steps.indexOf(pkg.estado)
    const stepIndex = steps.indexOf(step)
    if (stepIndex < currentIndex) {
      // pasos anteriores: verde suave
      return 'bg-green-200 text-green-800'
    } else if (stepIndex === currentIndex) {
      // paso actual: verde fuerte
      return 'bg-green-500 text-white font-semibold'
    } else {
      // pasos futuros: gris
      return 'bg-neutral-200 text-neutral-600'
    }
  }

  return (
    <div className="card">
      <h2 className="mb-2 text-base font-semibold">Guía {pkg.guia}</h2>
      <p className="mb-4 text-sm text-neutral-600">
        Remitente: {pkg.remitente} · Destinatario: {pkg.destinatario}
      </p>

      <ol className="flex items-center justify-between gap-2">
        {steps.map(step => (
          <li
            key={step}
            className={`flex-1 rounded-full px-3 py-2 text-center text-sm transition-colors ${getStepClass(step)}`}
          >
            {step}
          </li>
        ))}
      </ol>
    </div>
  )
}
