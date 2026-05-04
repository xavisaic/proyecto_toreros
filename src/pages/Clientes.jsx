import { useMemo, useState } from 'react'
import Layout from '../components/Layout'
import SearchInput from '../components/SearchInput'
import BadgeEstado from '../components/BadgeEstado'
import ClienteModal from '../components/ClienteModal'
import DataTable from '../components/DataTable'

export default function Clientes({ clientes, cuentas, onAgregarCliente }) {
  const [busqueda, setBusqueda] = useState('')
  const [seleccionado, setSeleccionado] = useState(null)
  const [nuevo, setNuevo] = useState({ nombre: '', rut: '', telefono: '', direccion: '' })
  const [error, setError] = useState('')
  const filtrados = useMemo(() => clientes.filter((c) => `${c.nombre} ${c.rut}`.toLowerCase().includes(busqueda.toLowerCase())), [clientes, busqueda])
  const guardar = () => {
    if (!nuevo.nombre || !nuevo.rut) return setError('Nombre y RUT son obligatorios')
    onAgregarCliente(nuevo)
    setNuevo({ nombre: '', rut: '', telefono: '', direccion: '' }); setError('')
  }
  return <Layout titulo="Gestión de clientes"><div className="d-flex gap-2 mb-3 flex-column flex-md-row"><SearchInput value={busqueda} onChange={setBusqueda} placeholder="Buscar por nombre o RUT"/><button className="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#nuevoCliente">Nuevo cliente</button></div>
  <div className="collapse mb-3" id="nuevoCliente"><div className="card card-body">{error && <div className="alert alert-danger py-2">{error}</div>}<div className="row g-2">{['nombre','rut','telefono','direccion'].map((k)=><div className="col-md-3" key={k}><input className="form-control" placeholder={k[0].toUpperCase()+k.slice(1)} value={nuevo[k]} onChange={(e)=>setNuevo({...nuevo,[k]:e.target.value})}/></div>)}<div className="col-md-2"><button className="btn btn-success w-100" onClick={guardar}>Guardar</button></div></div></div></div>
  <DataTable columnas={['Nombre','RUT','Teléfono','Estado','Acciones']} data={filtrados} renderFila={(c)=><tr key={c.id}><td>{c.nombre}</td><td>{c.rut}</td><td>{c.telefono}</td><td><BadgeEstado estado={c.estado}/></td><td><button className="btn btn-outline-dark btn-sm" onClick={()=>setSeleccionado(c)}>Ver detalle</button></td></tr>} />
  <ClienteModal cliente={seleccionado} cuenta={cuentas.find((x)=>x.clienteId===seleccionado?.id)} onClose={()=>setSeleccionado(null)} /></Layout>
}
