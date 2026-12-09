import { resorts } from './data.js'

const DESTINATIONS = [
  'Batangas, Philippines',
  ...new Set(resorts.map((resort) => {
    const [city, province] = resort.place.split(',').map((part) => part.trim())
    return `${city.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase())}, ${province.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase())}`
  })),
]

export default function DestinationCombobox({ value, onChange }) {
  return (
    <label className="field destination-combo">
      Destination
      <input
        type="text"
        name="destination"
        list="resort-destinations"
        role="combobox"
        aria-autocomplete="list"
        aria-label="Destination"
        autoComplete="off"
        placeholder="Choose a destination"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <span className="destination-caret" aria-hidden="true">▾</span>
      <datalist id="resort-destinations">
        {DESTINATIONS.map((destination) => <option key={destination} value={destination} />)}
      </datalist>
    </label>
  )
}
