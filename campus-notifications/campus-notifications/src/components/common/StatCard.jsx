import './StatCard.css'

export default function StatCard({ label, value, sub, accent }) {
  return (
    <div className="stat-card card" style={accent ? { borderColor: accent } : {}}>
      <div className="stat-card__value" style={accent ? { color: accent } : {}}>{value}</div>
      <div className="stat-card__label">{label}</div>
      {sub && <div className="stat-card__sub">{sub}</div>}
    </div>
  )
}
