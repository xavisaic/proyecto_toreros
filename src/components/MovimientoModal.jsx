import { useState } from 'react'
import { fechaHoy } from '../utils/formato'

export default function MovimientoModal({ clientes, onGuardar, onClose }) {
  const [form, setForm] = useState({ clienteId: '', tipo: 'Cargo', monto: '', fecha: fechaHoy(), descripcion: '' })
  const [error, setError] = useState('')
  const guardar = () => {
    if (!form.clienteId || !form.monto || Number(form.monto) <= 0) return setError('Completa cliente y monto válido')
    onGuardar({ ...form, clienteId: Number(form.clienteId), monto: Number(form.monto) })
    onClose()
  }
  return <div className="modal d-block fondo-modal"><div className="modal-dialog"><div className="modal-content"><div className="modal-header"><h5>Nuevo movimiento</h5><button className="btn-close" onClick={onClose}/></div><div className="modal-body d-grid gap-2">
    {error && <div className="alert alert-danger py-2">{error}</div>}
    <select className="form-select" onChange={(e)=>setForm({...form,clienteId:e.target.value})}><option value="">Selecciona cliente</option>{clientes.map(c=><option key={c.id} value={c.id}>{c.nombre}</option>)}</select>
    <select className="form-select" value={form.tipo} onChange={(e)=>setForm({...form,tipo:e.target.value})}><option>Cargo</option><option>Abono</option><option>Ajuste</option></select>
    <input className="form-control" type="number" placeholder="Monto" onChange={(e)=>setForm({...form,monto:e.target.value})} />
    <input className="form-control" type="date" value={form.fecha} onChange={(e)=>setForm({...form,fecha:e.target.value})} />
    <input className="form-control" placeholder="Descripción" onChange={(e)=>setForm({...form,descripcion:e.target.value})} />
  </div><div className="modal-footer"><button className="btn btn-secondary" onClick={onClose}>Cancelar</button><button className="btn btn-primary" onClick={guardar}>Guardar</button></div></div></div></div>
}
