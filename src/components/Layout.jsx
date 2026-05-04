import Navbar from './Navbar'

export default function Layout({ titulo, children }) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-light-subtle">
      <Navbar />
      <main className="container py-4 flex-grow-1">
        <h1 className="h3 mb-4">{titulo}</h1>
        {children}
      </main>
      <footer className="bg-dark text-light text-center py-2 small">© 2026 Minimarket Los Toreros</footer>
    </div>
  )
}
