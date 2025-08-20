import ItemCard from './ItemCard'

export default function ItemList({ items }){
  return (
    <div className="grid">
      {items.map(p => <ItemCard key={p.id} item={p} />)}
    </div>
  )
}
