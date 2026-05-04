import { formatearCLP } from '../utils/formato'

export default function StatCard({ titulo, valor, tipoMoneda = false }) {
  return (
    <div className="col-md-6 col-xl-3">
      <div className="card border-0 shadow-sm h-100">
        <div className="card-body">
          <p className="text-secondary mb-2">{titulo}</p>
          <h3 className="mb-0">{tipoMoneda ? formatearCLP(valor) : valor}</h3>
        </div>
      </div>
    </div>
  )
}
