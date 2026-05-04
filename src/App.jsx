import { Navigate, Route, Routes } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { clientesIniciales } from './data/clientes'
import { cuentasIniciales } from './data/cuentas'
import { movimientosIniciales } from './data/movimientos'
import { usuariosIniciales } from './data/usuarios'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Clientes from './pages/Clientes'
import Cuentas from './pages/Cuentas'
import Movimientos from './pages/Movimientos'
import Usuarios from './pages/Usuarios'

export default function App() {
  const [logueado, setLogueado] = useState(false)
  const [clientes, setClientes] = useState(clientesIniciales)
  const [cuentas, setCuentas] = useState(cuentasIniciales)
  const [movimientos, setMovimientos] = useState(movimientosIniciales)
  const [usuarios] = useState(usuariosIniciales)

  const cuentasCalculadas = useMemo(() => {
    return cuentas.map((cuenta) => {
      const movs = movimientos.filter((m) => m.clienteId === cuenta.clienteId)
      const saldoMovs = movs.reduce((acc, m) => acc + (m.tipo === 'Abono' ? -m.monto : m.monto), 0)
      const saldoUsado = Math.max(0, cuenta.saldoUsado + saldoMovs)
      const disponible = Math.max(0, cuenta.lineaCredito - saldoUsado)
      const diasSinPagar = Math.floor((new Date() - new Date(cuenta.ultimaFechaPago)) / 86400000)
      const estado = diasSinPagar > 45 ? 'En mora' : saldoUsado > cuenta.lineaCredito * 0.7 ? 'Por cobrar' : 'Al día'
      return { ...cuenta, saldoUsado, disponible, estado }
    })
  }, [cuentas, movimientos])

  const agregarCliente = (nuevoCliente) => {
    const id = clientes.length ? Math.max(...clientes.map((c) => c.id)) + 1 : 1
    setClientes([...clientes, { ...nuevoCliente, id, estado: 'Activo' }])
    setCuentas([...cuentas, { id, clienteId: id, lineaCredito: 200000, saldoUsado: 0, ultimaFechaPago: new Date().toISOString().slice(0, 10) }])
  }

  const agregarMovimiento = (nuevoMovimiento) => {
    const id = movimientos.length ? Math.max(...movimientos.map((m) => m.id)) + 1 : 1
    setMovimientos([{ ...nuevoMovimiento, id }, ...movimientos])
  }

  if (!logueado) return <Login onLogin={() => setLogueado(true)} />

  return (
    <Routes>
      <Route path="/" element={<Dashboard clientes={clientes} cuentas={cuentasCalculadas} movimientos={movimientos} />} />
      <Route path="/clientes" element={<Clientes clientes={clientes} onAgregarCliente={agregarCliente} cuentas={cuentasCalculadas} />} />
      <Route path="/cuentas" element={<Cuentas clientes={clientes} cuentas={cuentasCalculadas} />} />
      <Route path="/movimientos" element={<Movimientos clientes={clientes} movimientos={movimientos} onAgregarMovimiento={agregarMovimiento} />} />
      <Route path="/usuarios" element={<Usuarios usuarios={usuarios} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
