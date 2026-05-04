export default function BadgeEstado({ estado }) {
  const mapa = {
    Activo: 'success', Inactivo: 'secondary', 'Al día': 'success', 'Por cobrar': 'warning text-dark', 'En mora': 'danger',
    Cargo: 'danger', Abono: 'primary', Ajuste: 'info text-dark',
  }
  return <span className={`badge ${mapa[estado] ? `bg-${mapa[estado]}` : 'bg-secondary'}`}>{estado}</span>
}
