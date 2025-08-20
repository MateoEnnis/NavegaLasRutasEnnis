import { Link, NavLink } from 'react-router-dom'
import categories from '../data/categories'

export default function NavBar(){
  return (
    <nav>
      <div className="nav-inner">
        <Link className="brand" to="/">Mi Tienda</Link>
        <div className="menu">
          <NavLink to="/">Todos</NavLink>
          {categories.map(cat => (
            <NavLink key={cat.id} to={`/category/${cat.id}`}>
              {cat.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
