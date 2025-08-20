import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ItemList from '../components/ItemList'
import { getProducts, getProductsByCategory } from '../services/products'

export default function ItemListContainer({ greeting = '' }){
  const { categoryId } = useParams()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    const loader = categoryId ? getProductsByCategory(categoryId) : getProducts()
    loader.then(data => { if(active) setItems(data) }).finally(() => { if(active) setLoading(false) })
    return () => { active = false }
  }, [categoryId])

  return (
    <section>
      <header className="header-pad"><h1>{greeting} {categoryId ? '('+categoryId+')' : ''}</h1></header>
      {loading ? <p className="loading">Cargando...</p> : <ItemList items={items} />}
    </section>
  )
}
