import { Link } from 'react-router-dom'

export default function ItemCard({ item }){
  return (
    <div className="card">
      <img src={item.pictureUrl} alt={item.title} loading="lazy" />
      <h3>{item.title}</h3>
      <p className="price">€ {item.price}</p>
      <Link className="btn" to={`/item/${item.id}`}>Ver detalle</Link>
    </div>
  )
}
