export default function DataTable({ columnas, data, renderFila }) {
  return (
    <div className="table-responsive shadow-sm bg-white rounded-3">
      <table className="table table-hover align-middle mb-0">
        <thead className="table-light">
          <tr>{columnas.map((col) => <th key={col}>{col}</th>)}</tr>
        </thead>
        <tbody>
          {data.length ? data.map(renderFila) : <tr><td colSpan={columnas.length} className="text-center py-4">Sin registros</td></tr>}
        </tbody>
      </table>
    </div>
  )
}
