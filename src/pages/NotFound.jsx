import { Link } from 'react-router-dom'
export default function NotFound(){
  return (
    <div className="card">
      <h2>404 – Página no encontrada</h2>
      <p>Revisa la URL o vuelve al catálogo.</p>
      <Link className="btn" to="/">Ir al inicio</Link>
    </div>
  )
}
