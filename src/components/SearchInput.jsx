export default function SearchInput({ value, onChange, placeholder = 'Buscar...' }) {
  return <input className="form-control" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
}
