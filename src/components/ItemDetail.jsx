import ItemCount from './ItemCount'

export default function ItemDetail({ item }){
  if(!item) return null
  const handleAdd = (qty) => {
    alert(`Agregado ${qty} unidad(es) de \'${item.title}\' (demo)`)
  }
  return (
    <div className="card">
      <img src={item.pictureUrl} alt={item.title} loading="lazy" style={{height:280}} />
      <h2>{item.title}</h2>
      <p>{item.description}</p>
      <p><strong>Stock:</strong> {item.stock}</p>
      <p className="price">€ {item.price}</p>
      <ItemCount stock={item.stock} onAdd={handleAdd} />
    </div>
  )
}
