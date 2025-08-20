import { useState } from 'react'

export default function ItemCount({ initial = 1, stock = 0, onAdd }){
  const [qty, setQty] = useState(initial)
  const inc = () => setQty(q => (q < stock ? q + 1 : q))
  const dec = () => setQty(q => (q > 1 ? q - 1 : q))
  return (
    <div style={{display:'flex',gap:8,alignItems:'center',marginTop:12}}>
      <button className="btn" onClick={dec} disabled={qty<=1}>-</button>
      <span>{qty}</span>
      <button className="btn" onClick={inc} disabled={qty>=stock}>+</button>
      <button className="btn" onClick={() => onAdd?.(qty)} disabled={stock===0}>Agregar</button>
    </div>
  )
}
