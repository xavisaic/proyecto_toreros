import Layout from '../components/Layout'
import BadgeEstado from '../components/BadgeEstado'
import DataTable from '../components/DataTable'
import { formatearCLP } from '../utils/formato'

export default function Cuentas({ clientes, cuentas }) {
  return <Layout titulo="Cuentas de crédito"><DataTable columnas={['Cliente','Línea','Usado','Disponible','Estado']} data={cuentas} renderFila={(cuenta)=>{const cliente=clientes.find(c=>c.id===cuenta.clienteId); return <tr key={cuenta.id}><td>{cliente?.nombre}</td><td>{formatearCLP(cuenta.lineaCredito)}</td><td>{formatearCLP(cuenta.saldoUsado)}</td><td>{formatearCLP(cuenta.disponible)}</td><td><BadgeEstado estado={cuenta.estado}/></td></tr>}}/></Layout>
}
