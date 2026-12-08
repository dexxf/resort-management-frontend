import { Link } from 'react-router-dom'

export default function Button({ to, variant = 'primary', ...props }) {
  const className = `btn btn-${variant}`
  return to ? <Link to={to} className={className} {...props} /> : <button className={className} {...props} />
}
