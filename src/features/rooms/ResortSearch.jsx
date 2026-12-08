import { useState } from 'react'
import { Link } from 'react-router-dom'
import ResortCard from './ResortCard.jsx'
import Field from '../../components/Field.jsx'
import { resorts } from './data.js'

const prices = { 'Any price': () => true, 'Under ₱4,000': (p) => p < 4000, '₱4,000–₱5,000': (p) => p >= 4000 && p <= 5000, 'Over ₱5,000': (p) => p > 5000 }

export default function ResortSearch() {
  const [price, setPrice] = useState('Any price')
  const [room, setRoom] = useState('Any room type')
  const [ac, setAc] = useState('Any')
  const shown = resorts.filter((r) => prices[price](Number(r.price.replace(',', ''))))
  return (
    <>
      <div><small>EXPLORE / BATANGAS</small><h1>Find your kind of coast</h1><p>Compare places to stay for Dec 18–20, 2026.</p></div>
      <form className="card search"><Field label="DESTINATION" defaultValue="Batangas, Philippines"/><Field label="CHECK-IN AND OUT" defaultValue="Dec 18 – 20, 2026"/><Field label="GUESTS" defaultValue="2 adults"/><button className="btn btn-primary">Update search →</button></form>
      <div className="search-layout"><fieldset className="card body filters"><legend>Filters</legend><b>ROOM TYPE</b>{['Any room type','Single','Couple','Family','Group'].map(x=><label key={x}><input type="radio" checked={room===x} onChange={()=>setRoom(x)}/> {x}</label>)}<hr/><b>AIR CONDITIONING</b>{['Any','AC','Non-AC'].map(x=><label key={x}><input type="radio" checked={ac===x} onChange={()=>setAc(x)}/> {x}</label>)}<hr/><b>PRICE PER NIGHT</b>{Object.keys(prices).map((p)=><label key={p}><input type="radio" checked={p===price} onChange={()=>setPrice(p)}/> {p}</label>)}<button type="button" className="btn btn-outline" onClick={()=>{setPrice('Any price');setRoom('Any room type');setAc('Any')}}>Clear filters</button></fieldset>
      <div className="results"><header className="between"><b>{shown.length} available resorts</b><button className="btn btn-outline">Sort: Recommended ⌄</button></header><div className="grid three">{shown.map((r) => <Link key={r.name} to="/resorts/amihan-cove"><ResortCard {...r} /></Link>)}</div><div className="card body"><b>Prices are shown per room, per night.</b><p>Review deposit and cancellation terms before reserving.</p></div></div></div>
    </>
  )
}
