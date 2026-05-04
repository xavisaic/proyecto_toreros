import { NavLink } from 'react-router-dom'

const enlaces = [
  ['/', 'Dashboard'],
  ['/clientes', 'Clientes'],
  ['/cuentas', 'Cuentas'],
  ['/movimientos', 'Movimientos'],
  ['/usuarios', 'Usuarios'],
]

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <span className="navbar-brand fw-bold">Los Toreros</span>
        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menuNav"><span className="navbar-toggler-icon" /></button>
        <div className="collapse navbar-collapse" id="menuNav">
          <ul className="navbar-nav ms-auto">
            {enlaces.map(([to, label]) => (
              <li key={to} className="nav-item">
                <NavLink to={to} className={({ isActive }) => `nav-link ${isActive ? 'active fw-semibold' : ''}`}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}
