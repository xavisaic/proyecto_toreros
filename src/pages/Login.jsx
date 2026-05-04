import { useState } from 'react'

export default function Login({ onLogin }) {
  const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')
  const ingresar = (e) => {
    e.preventDefault()
    if (!correo.includes('@') || clave.length < 4) return setError('Ingresa correo válido y clave de al menos 4 caracteres')
    onLogin()
  }
  return <div className="login-fondo d-flex align-items-center justify-content-center min-vh-100"><form className="card p-4 shadow login-card" onSubmit={ingresar}><h2 className="h4 mb-3 text-center">Los Toreros</h2><p className="text-center text-secondary">Sistema de Gestión de Crédito</p>{error && <div className="alert alert-danger py-2">{error}</div>}<input className="form-control mb-2" placeholder="Correo" value={correo} onChange={(e)=>setCorreo(e.target.value)}/><input type="password" className="form-control mb-3" placeholder="Contraseña" value={clave} onChange={(e)=>setClave(e.target.value)}/><button className="btn btn-dark w-100">Iniciar sesión</button></form></div>
}
