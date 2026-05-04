import { useState } from 'react'
import Layout from '../components/Layout'
import BadgeEstado from '../components/BadgeEstado'
import UsuarioModal from '../components/UsuarioModal'
import DataTable from '../components/DataTable'

export default function Usuarios({ usuarios }) {
  const [seleccionado, setSeleccionado] = useState(null)
  return <Layout titulo="Usuarios del sistema"><DataTable columnas={['Nombre','Correo','Rol','Estado','Acciones']} data={usuarios} renderFila={(u)=><tr key={u.id}><td>{u.nombre}</td><td>{u.correo}</td><td>{u.rol}</td><td><BadgeEstado estado={u.estado}/></td><td><button className="btn btn-outline-dark btn-sm" onClick={()=>setSeleccionado(u)}>Ver</button></td></tr>} />
  <UsuarioModal usuario={seleccionado} onClose={()=>setSeleccionado(null)} /></Layout>
}
