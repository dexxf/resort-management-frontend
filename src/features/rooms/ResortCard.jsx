export default function ResortCard({ place, rating, name, text, price }) {
  return (
    <article className="card">
      <div className="photo" />
      <div className="body">
        <div className="between small"><span>{place}</span><span>★ {rating}</span></div>
        <h3>{name}</h3>
        <p className="small">{text}</p>
        <div className="between small"><span>From ₱{price} / night</span><span className="tag">Available</span></div>
      </div>
    </article>
  )
}
