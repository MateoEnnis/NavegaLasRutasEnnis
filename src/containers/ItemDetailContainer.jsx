import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductById } from '../services/products'
import ItemDetail from '../components/ItemDetail'

export default function ItemDetailContainer(){
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    getProductById(id)
      .then(data => { if(active) setItem(data) })
      .finally(() => { if(active) setLoading(false) })
    return () => { active = false }
  }, [id])

  if(loading) return <p className="loading">Cargando detalle...</p>
  if(!item) return <p>No se encontró el producto. <Link to="/">Volver</Link></p>
  return <ItemDetail item={item} />
}
