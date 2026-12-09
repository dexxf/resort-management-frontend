import Field from '../../components/Field.jsx'

function addDays(date, days) {
  const value = new Date(`${date}T12:00:00`)
  value.setDate(value.getDate() + days)
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`
}

function todayLocal() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

const presetCheckIn = '2026-12-18'
const presetCheckOut = '2026-12-20'
const today = todayLocal()
export const DEFAULT_CHECK_IN = presetCheckIn < today ? addDays(today, 1) : presetCheckIn
export const DEFAULT_CHECK_OUT = presetCheckOut <= DEFAULT_CHECK_IN
  ? addDays(DEFAULT_CHECK_IN, 2)
  : presetCheckOut

export default function StayDateFields({ checkIn, checkOut, onCheckInChange, onCheckOutChange }) {
  const today = todayLocal()

  return (
    <>
      <Field
        label="Check-in"
        name="checkIn"
        type="date"
        value={checkIn}
        min={today}
        required
        onChange={(event) => {
          const nextCheckIn = event.target.value
          onCheckInChange(nextCheckIn)
          if (nextCheckIn && checkOut <= nextCheckIn) onCheckOutChange(addDays(nextCheckIn, 1))
        }}
      />
      <Field
        label="Check-out"
        name="checkOut"
        type="date"
        value={checkOut}
        min={checkIn ? addDays(checkIn, 1) : addDays(today, 1)}
        required
        onChange={(event) => onCheckOutChange(event.target.value)}
      />
    </>
  )
}
