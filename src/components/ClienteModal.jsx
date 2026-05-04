export default function ClienteModal({ cliente, cuenta, onClose }) {
  if (!cliente) return null
  return (
    <div className="modal d-block fondo-modal" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content">
          <div className="modal-header"><h5 className="modal-title">Detalle de cliente</h5><button className="btn-close" onClick={onClose} /></div>
          <div className="modal-body">
            <p><strong>Nombre:</strong> {cliente.nombre}</p><p><strong>RUT:</strong> {cliente.rut}</p><p><strong>Teléfono:</strong> {cliente.telefono}</p>
            <p><strong>Dirección:</strong> {cliente.direccion}</p><p><strong>Línea:</strong> ${cuenta?.lineaCredito?.toLocaleString('es-CL') || 0}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
