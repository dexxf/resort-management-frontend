import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ResortCard from './ResortCard.jsx'
import DestinationCombobox from './DestinationCombobox.jsx'
import StayDateFields, { DEFAULT_CHECK_IN, DEFAULT_CHECK_OUT } from './StayDateFields.jsx'
import { resorts } from './data.js'

const prices = {
  'Any price': () => true,
  'Under ₱4,000': (price) => price < 4000,
  '₱4,000–₱5,000': (price) => price >= 4000 && price <= 5000,
  'Over ₱5,000': (price) => price > 5000,
}

const sorters = {
  recommended: (a, b) => resorts.indexOf(a) - resorts.indexOf(b),
  'price-low': (a, b) => Number(a.price.replace(',', '')) - Number(b.price.replace(',', '')),
  'price-high': (a, b) => Number(b.price.replace(',', '')) - Number(a.price.replace(',', '')),
  rating: (a, b) => b.rating - a.rating,
  name: (a, b) => a.name.localeCompare(b.name),
}

export default function ResortSearch() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [price, setPrice] = useState('Any price')
  const [room, setRoom] = useState('Any room type')
  const [ac, setAc] = useState('Any')
  const [sort, setSort] = useState('recommended')
  const [destination, setDestination] = useState(searchParams.get('destination') || 'Batangas, Philippines')
  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') || DEFAULT_CHECK_IN)
  const [checkOut, setCheckOut] = useState(searchParams.get('checkOut') || DEFAULT_CHECK_OUT)
  const [guests, setGuests] = useState(searchParams.get('guests') || '2')

  const shown = useMemo(() => {
    const city = destination.trim().split(',')[0].toLowerCase()
    return resorts
      .filter((resort) => !city || city === 'batangas' || resort.place.toLowerCase().includes(city))
      .filter((resort) => prices[price](Number(resort.price.replace(',', ''))))
      .sort(sorters[sort])
  }, [destination, price, sort])

  function applySearch(event) {
    event.preventDefault()
    setSearchParams({ destination, checkIn, checkOut, guests })
  }

  function clearFilters() {
    setPrice('Any price')
    setRoom('Any room type')
    setAc('Any')
  }

  const detailQuery = new URLSearchParams({ destination, checkIn, checkOut, guests }).toString()

  return (
    <>
      <div><small>EXPLORE / BATANGAS</small><h1>Find your kind of coast</h1><p>Compare places to stay for your selected dates.</p></div>
      <form className="card search" onSubmit={applySearch}>
        <DestinationCombobox value={destination} onChange={setDestination} />
        <StayDateFields checkIn={checkIn} checkOut={checkOut} onCheckInChange={setCheckIn} onCheckOutChange={setCheckOut} />
        <label className="field guests-field">
          Guests
          <input name="guests" type="number" min="1" max="10" step="1" value={guests} onChange={(event) => setGuests(event.target.value)} required />
        </label>
        <button className="btn btn-primary" type="submit">Update search →</button>
      </form>
      <div className="search-layout">
        <fieldset className="card body filters">
          <legend>Filters</legend>
          <b>ROOM TYPE</b>
          {['Any room type','Single','Couple','Family','Group'].map((option) => <label key={option}><input type="radio" checked={room === option} onChange={() => setRoom(option)} /> {option}</label>)}
          <hr />
          <b>AIR CONDITIONING</b>
          {['Any','AC','Non-AC'].map((option) => <label key={option}><input type="radio" checked={ac === option} onChange={() => setAc(option)} /> {option}</label>)}
          <hr />
          <b>PRICE PER NIGHT</b>
          {Object.keys(prices).map((option) => <label key={option}><input type="radio" checked={option === price} onChange={() => setPrice(option)} /> {option}</label>)}
          <button type="button" className="btn btn-outline" onClick={clearFilters}>Clear filters</button>
        </fieldset>
        <div className="results">
          <header className="between">
            <b>{shown.length} available resorts</b>
            <label className="sort-control">Sort by
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="rating">Guest rating</option>
                <option value="name">Name: A to Z</option>
              </select>
            </label>
          </header>
          <div className="grid three">{shown.map((resort) => <Link key={resort.name} to={`/resorts/amihan-cove?${detailQuery}`}><ResortCard {...resort} /></Link>)}</div>
          <div className="card body"><b>Prices are shown per room, per night.</b><p>Review deposit and cancellation terms before reserving.</p></div>
        </div>
      </div>
    </>
  )
}
