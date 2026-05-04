export default function UsuarioModal({ usuario, onClose }) {
  if (!usuario) return null
  return (
    <div className="modal d-block fondo-modal" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content">
          <div className="modal-header"><h5 className="modal-title">Detalle usuario</h5><button className="btn-close" onClick={onClose}/></div>
          <div className="modal-body"><p><strong>Nombre:</strong> {usuario.nombre}</p><p><strong>Correo:</strong> {usuario.correo}</p><p><strong>Rol:</strong> {usuario.rol}</p></div>
        </div>
      </div>
    </div>
  )
}
