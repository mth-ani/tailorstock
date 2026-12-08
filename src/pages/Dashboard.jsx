import Icon from '../components/Icon'
import StatCard from '../components/StatCard'
import { getInventoryStats, getStockStatus } from '../utils/calculations'
import { formatCurrency, formatDate } from '../utils/formatting'

export default function Dashboard({ searchValue, inventory, onNavigate }) {
  const { materials, categories, suppliers, transactions } = inventory
  const stats = getInventoryStats(materials, suppliers)
  const alerts = materials.filter((item) => getStockStatus(item) !== 'In Stock')
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
  const visibleActivities = recent.filter((activity) => {
    const query = searchValue.trim().toLowerCase()
    return !query || `${activity.materialName} ${activity.reason} ${activity.supplier} ${activity.note}`.toLowerCase().includes(query)
  })

  const summary = categories.map((category, index) => {
    const items = materials.filter((item) => item.category === category.name)
    const quantity = items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
    const colors = ['#b68a65', '#7d9c88', '#b5a18f', '#8d88a3', '#c8ad88', '#9eaaa5']
    return { name: category.name, total: items.length, quantity, color: colors[index % colors.length] }
  }).filter((item) => item.total > 0)

  const stockedPercent = stats.totalMaterials ? Math.round(((stats.totalMaterials - stats.outOfStock) / stats.totalMaterials) * 100) : 0

  return (
    <div className="dashboard-page">
      <section className="welcome-row">
        <div><p className="section-kicker">Inventory overview</p><h2>Good morning, Administrator</h2></div>
        <div className="dashboard-actions"><button className="secondary-button" type="button" onClick={() => window.print()}><Icon name="download" size={18} /> Print overview</button><button className="primary-button" type="button" onClick={() => onNavigate('stock')}>+ Stock movement</button></div>
      </section>

      <section className="stats-grid" aria-label="Inventory overview">
        <StatCard title="Total materials" value={stats.totalMaterials} detail="Across all categories" icon="box" tone="sage" />
        <StatCard title="Categories" value={categories.length} detail="Organized collections" icon="layers" tone="sand" />
        <StatCard title="Available stock" value={stats.totalAvailable.toLocaleString()} detail="Units currently in stock" icon="cubes" tone="rose" />
        <StatCard title="Suppliers" value={stats.totalSuppliers} detail="Active suppliers" icon="suppliers" tone="sand" />
      </section>

      <section className="stats-grid secondary-stats">
        <StatCard title="Low stock" value={stats.lowStock} detail="Requires replenishment" icon="alert" tone="amber" />
        <StatCard title="Out of stock" value={stats.outOfStock} detail="Unavailable materials" icon="alert" tone="rose" />
        <StatCard title="Inventory value" value={formatCurrency(stats.inventoryValue)} detail="Based on current quantity" icon="reports" tone="sage" />
        <article className="quick-actions-card"><p>Quick actions</p><div><button type="button" onClick={() => onNavigate('materials')}>Add material</button><button type="button" onClick={() => onNavigate('suppliers')}>Add supplier</button></div></article>
      </section>

      <section className="dashboard-grid">
        <article className="panel activity-panel">
          <div className="panel-header"><div><p className="panel-kicker">Latest updates</p><h3>Recent stock activity</h3></div><button className="text-button" type="button" onClick={() => onNavigate('stock')}>View all <Icon name="chevron" size={15} /></button></div>
          <div className="activity-list">
            {visibleActivities.length ? visibleActivities.map((activity) => (
              <div className="activity-item" key={activity.id}>
                <div className={`activity-icon ${activity.type === 'in' ? 'green' : 'rose'}`}><Icon name={activity.type === 'in' ? 'arrowDown' : 'arrowUp'} size={17} /></div>
                <div className="activity-main"><strong>{activity.materialName}</strong><span>{activity.type === 'in' ? 'Stock received' : activity.reason || 'Stock issued'} · {formatDate(activity.date)}</span></div>
                <div className="activity-meta"><strong className={activity.type === 'in' ? 'quantity-in' : 'quantity-out'}>{activity.type === 'in' ? '+' : '-'}{activity.quantity}</strong><span>{activity.type === 'in' ? 'Stock in' : 'Stock out'}</span></div>
              </div>
            )) : <div className="empty-state"><Icon name="search" size={24} /><strong>No matching activities</strong><span>Try another search term.</span></div>}
          </div>
        </article>

        <article className="panel summary-panel">
          <div className="panel-header"><div><p className="panel-kicker">By category</p><h3>Inventory summary</h3></div></div>
          <div className="summary-total"><div className="donut" style={{ background: `conic-gradient(#718876 0 ${stockedPercent}%, #e8ece7 ${stockedPercent}% 100%)` }}><div><strong>{stockedPercent}%</strong><span>stocked</span></div></div><div className="summary-metrics"><div><span>Available</span><strong>{stats.totalAvailable.toLocaleString()}</strong></div><div><span>Out of stock</span><strong>{stats.outOfStock}</strong></div></div></div>
          <div className="category-bars">{summary.length ? summary.map((item) => {
            const max = Math.max(...summary.map((entry) => entry.quantity), 1)
            return <div className="category-bar-row" key={item.name}><div className="category-bar-label"><span><i style={{ background: item.color }} />{item.name}</span><strong>{item.quantity}</strong></div><div className="category-bar"><div style={{ width: `${Math.max(4, (item.quantity / max) * 100)}%`, background: item.color }} /></div></div>
          }) : <div className="empty-state"><strong>No inventory summary</strong><span>Add materials to see a summary.</span></div>}</div>
        </article>
      </section>

      <section className="panel alerts-panel">
        <div className="panel-header"><div><p className="panel-kicker">Action required</p><h3>Stock alerts</h3></div><button className="text-button" type="button" onClick={() => onNavigate('materials')}>View all <Icon name="chevron" size={15} /></button></div>
        <div className="table-wrap"><table><thead><tr><th>Material</th><th>ID</th><th>Category</th><th>Available</th><th>Minimum</th><th>Status</th></tr></thead><tbody>{alerts.slice(0, 5).map((item) => { const stockStatus = getStockStatus(item); return <tr key={item.id}><td><strong>{item.name}</strong></td><td>{item.id}</td><td>{item.category}</td><td><strong>{item.quantity} {item.unit}</strong></td><td>{item.minimumStock} {item.unit}</td><td><span className={`status-pill ${stockStatus === 'Out of Stock' ? 'danger' : 'warning'}`}>{stockStatus}</span></td></tr> })}</tbody></table>{!alerts.length && <div className="empty-state"><Icon name="check" size={24} /><strong>No stock alerts</strong><span>All materials are above their minimum levels.</span></div>}</div>
      </section>
    </div>
  )
}
