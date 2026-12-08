import Icon from './Icon'

export default function StatCard({ title, value, detail, icon, tone = 'sand', trend }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon name={icon} size={21} /></div>
      <div className="stat-card-head">
        <p>{title}</p>
        {trend && <span className="trend-badge">{trend}</span>}
      </div>
      <strong className="stat-value">{value}</strong>
      <span className="stat-detail">{detail}</span>
    </article>
  )
}
