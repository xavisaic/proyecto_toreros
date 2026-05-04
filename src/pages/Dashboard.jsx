import Layout from '../components/Layout'
import StatCard from '../components/StatCard'

export default function Dashboard({ clientes, cuentas, movimientos }) {
  const deudaTotal = cuentas.reduce((acc, c) => acc + c.saldoUsado, 0)
  const inicioMes = new Date(); inicioMes.setDate(1)
  const abonosMes = movimientos.filter((m) => m.tipo === 'Abono' && new Date(m.fecha) >= inicioMes).reduce((acc, m) => acc + m.monto, 0)
  const mora = cuentas.filter((c) => c.estado === 'En mora').length
  return <Layout titulo="Resumen general"><div className="row g-3"><StatCard titulo="Clientes activos" valor={clientes.filter(c=>c.estado==='Activo').length} /><StatCard titulo="Deuda total" valor={deudaTotal} tipoMoneda /><StatCard titulo="Abonos del mes" valor={abonosMes} tipoMoneda /><StatCard titulo="Cuentas en mora" valor={mora} /></div></Layout>
}
