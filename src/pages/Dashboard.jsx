import Icon from '../components/Icon'
import StatCard from '../components/StatCard'
import { dashboardStats, recentActivities, inventorySummary, stockAlerts } from '../data/dashboardData'

export default function Dashboard({ searchValue }) {
  const visibleActivities = recentActivities.filter((activity) => {
    const query = searchValue.trim().toLowerCase()
    return !query || `${activity.title} ${activity.detail} ${activity.user}`.toLowerCase().includes(query)
  })

  return (
    <div className="dashboard-page">
      <section className="welcome-row">
        <div>
          <p className="section-kicker">Monday, 8 December</p>
          <h2>Good morning, Amina</h2>
        </div>
        <button className="secondary-button" type="button" onClick={() => window.print()}>
          <Icon name="download" size={18} /> Print overview
        </button>
      </section>

      <section className="stats-grid" aria-label="Inventory overview">
        <StatCard title="Total materials" value={dashboardStats.totalMaterials} detail="Across all categories" icon="box" tone="sage" trend="+6.2%" />
        <StatCard title="Categories" value={dashboardStats.categories} detail="Organized collections" icon="layers" tone="sand" />
        <StatCard title="Available stock" value={dashboardStats.availableStock.toLocaleString()} detail="Units currently in stock" icon="cubes" tone="rose" trend="+4.8%" />
        <StatCard title="Low stock" value={dashboardStats.lowStock} detail="Requires attention" icon="alert" tone="amber" />
      </section>

      <section className="dashboard-grid">
        <article className="panel activity-panel">
          <div className="panel-header">
            <div>
              <p className="panel-kicker">Latest updates</p>
              <h3>Recent stock activity</h3>
            </div>
            <button className="text-button" type="button">View all <Icon name="chevron" size={15} /></button>
          </div>

          <div className="activity-list">
            {visibleActivities.length ? visibleActivities.map((activity) => (
              <div className="activity-item" key={activity.id}>
                <div className={`activity-icon ${activity.tone}`}><Icon name={activity.type === 'in' ? 'arrowDown' : 'arrowUp'} size={17} /></div>
                <div className="activity-main">
                  <strong>{activity.title}</strong>
                  <span>{activity.detail} · {activity.user}</span>
                </div>
                <div className="activity-meta">
                  <strong className={activity.type === 'in' ? 'quantity-in' : 'quantity-out'}>{activity.quantity}</strong>
                  <span>{activity.time}</span>
                </div>
              </div>
            )) : (
              <div className="empty-state"><Icon name="search" size={24} /><strong>No matching activities</strong><span>Try another search term.</span></div>
            )}
          </div>
        </article>

        <article className="panel summary-panel">
          <div className="panel-header">
            <div>
              <p className="panel-kicker">By category</p>
              <h3>Inventory summary</h3>
            </div>
          </div>
          <div className="summary-total">
            <div className="donut" style={{ '--percent': '82%' }}><div><strong>82%</strong><span>stocked</span></div></div>
            <div className="summary-metrics">
              <div><span>Available</span><strong>2,846</strong></div>
              <div><span>Out of stock</span><strong>{dashboardStats.outOfStock}</strong></div>
            </div>
          </div>
          <div className="category-bars">
            {inventorySummary.map((item) => (
              <div className="category-bar-row" key={item.name}>
                <div className="category-bar-label"><span><i style={{ background: item.color }} />{item.name}</span><strong>{item.quantity}</strong></div>
                <div className="category-bar"><div style={{ width: `${item.percent}%`, background: item.color }} /></div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel alerts-panel">
        <div className="panel-header">
          <div>
            <p className="panel-kicker">Action required</p>
            <h3>Stock alerts</h3>
          </div>
          <button className="text-button" type="button">View all <Icon name="chevron" size={15} /></button>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Material</th><th>ID</th><th>Category</th><th>Available</th><th>Minimum</th><th>Status</th></tr></thead>
            <tbody>
              {stockAlerts.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.name}</strong></td>
                  <td>{item.id}</td>
                  <td>{item.category}</td>
                  <td><strong>{item.quantity} {item.unit}</strong></td>
                  <td>{item.minimum} {item.unit}</td>
                  <td><span className={`status-pill ${item.quantity === 0 ? 'danger' : 'warning'}`}>{item.quantity === 0 ? 'Out of stock' : 'Low stock'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
