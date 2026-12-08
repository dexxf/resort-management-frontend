import { useState } from 'react'
import Button from './Button.jsx'
export default function OrderPage({ title, items }) {
  const [tab, setTab] = useState('All')
  const [cart, setCart] = useState([])
  const total = cart.reduce((sum, i) => sum + i[2], 0)
  return (
    <>
      <h1>{title}</h1>
      <div className="row">{['All', ...new Set(items.map((i) => i[0]))].map((c) => <Button key={c} variant={c === tab ? 'primary' : 'outline'} onClick={() => setTab(c)}>{c}</Button>)}</div>
      <div className="grid two">{items.filter((i) => tab === 'All' || i[0] === tab).map((i) => <div className="card body" key={i[1]}><small>{i[0]}</small><b>{i[1]}</b><span>₱{i[2]}</span><Button onClick={() => setCart([...cart, i])}>Add +</Button></div>)}</div>
      <div className="card body"><h3>Room 204 · Sofia Mendoza</h3>{cart.map((i, n) => <p key={n}>{i[1]} · ₱{i[2]}</p>)}<b>Order total ₱{total}</b><Button disabled={!total} onClick={() => setCart([])}>Charge to room 204 →</Button></div>
    </>
  )
}
