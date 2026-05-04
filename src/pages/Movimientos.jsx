import { useMemo, useState } from 'react'
import Layout from '../components/Layout'
import BadgeEstado from '../components/BadgeEstado'
import MovimientoModal from '../components/MovimientoModal'
import DataTable from '../components/DataTable'
import { formatearCLP } from '../utils/formato'

export default function Movimientos({ clientes, movimientos, onAgregarMovimiento }) {
  const [filtroCliente, setFiltroCliente] = useState('')
  const [filtroTipo, setFiltroTipo] = useState('')
  const [abierto, setAbierto] = useState(false)

  const data = useMemo(() => movimientos.filter((m) => (!filtroCliente || m.clienteId === Number(filtroCliente)) && (!filtroTipo || m.tipo === filtroTipo)), [movimientos, filtroCliente, filtroTipo])

  return <Layout titulo="Historial de movimientos"><div className="d-flex gap-2 mb-3 flex-wrap"><select className="form-select w-auto" onChange={(e)=>setFiltroCliente(e.target.value)}><option value="">Todos los clientes</option>{clientes.map(c=><option key={c.id} value={c.id}>{c.nombre}</option>)}</select><select className="form-select w-auto" onChange={(e)=>setFiltroTipo(e.target.value)}><option value="">Todos los tipos</option><option>Cargo</option><option>Abono</option><option>Ajuste</option></select><button className="btn btn-primary" onClick={()=>setAbierto(true)}>Registrar movimiento</button></div>
  <DataTable columnas={['Fecha','Cliente','Tipo','Monto','Descripción']} data={data} renderFila={(m)=>{const cliente=clientes.find(c=>c.id===m.clienteId);return <tr key={m.id}><td>{m.fecha}</td><td>{cliente?.nombre}</td><td><BadgeEstado estado={m.tipo}/></td><td>{formatearCLP(m.monto)}</td><td>{m.descripcion}</td></tr>}} />
  {abierto && <MovimientoModal clientes={clientes} onGuardar={onAgregarMovimiento} onClose={()=>setAbierto(false)} />}</Layout>
}
