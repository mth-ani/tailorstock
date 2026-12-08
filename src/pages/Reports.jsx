import { useMemo, useState } from 'react'
import Icon from '../components/Icon'
import SearchBar from '../components/SearchBar'
import { getStockStatus, getInventoryStats } from '../utils/calculations'
import { formatCurrency, formatDate } from '../utils/formatting'

export default function Reports({ materials, categories, suppliers, transactions }) {
  const [report, setReport] = useState('inventory')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const stats = getInventoryStats(materials, suppliers)

  const filteredMaterials = useMemo(() => {
    let items = materials.filter((item) => !category || category === 'All' || item.category === category)
    if (search) items = items.filter((item) => `${item.name} ${item.id}`.toLowerCase().includes(search.toLowerCase()))
    if (report === 'low') items = items.filter((item) => getStockStatus(item) === 'Low Stock')
    if (report === 'out') items = items.filter((item) => getStockStatus(item) === 'Out of Stock')
    return items
  }, [materials, category, search, report])

  const filteredTransactions = useMemo(() => transactions.filter((item) => {
    const queryMatch = !search || `${item.materialName} ${item.id}`.toLowerCase().includes(search.toLowerCase())
    const startMatch = !startDate || item.date >= startDate
    const endMatch = !endDate || item.date <= endDate
    const typeMatch = report === 'stock-in' ? item.type === 'in' : report === 'stock-out' ? item.type === 'out' : true
    return queryMatch && startMatch && endMatch && typeMatch
  }), [transactions, search, startDate, endDate, report])

  const reportTitle = {
    inventory: 'Inventory Summary', low: 'Low Stock Report', out: 'Out of Stock Report', valuation: 'Inventory Valuation', 'stock-in': 'Stock-In History', 'stock-out': 'Stock-Out History'
  }[report]

  const stockReport = report === 'stock-in' || report === 'stock-out'

  return (
    <div className="module-page report-page">
      <div className="module-toolbar"><div><p className="section-kicker">Analysis & documentation</p><h2>Reports</h2></div><button className="secondary-button" type="button" onClick={() => window.print()}><Icon name="download" size={17} /> Print report</button></div>
      <div className="report-tabs"><button className={report === 'inventory' ? 'active' : ''} onClick={() => setReport('inventory')}>Inventory summary</button><button className={report === 'low' ? 'active' : ''} onClick={() => setReport('low')}>Low stock</button><button className={report === 'out' ? 'active' : ''} onClick={() => setReport('out')}>Out of stock</button><button className={report === 'valuation' ? 'active' : ''} onClick={() => setReport('valuation')}>Valuation</button><button className={report === 'stock-in' ? 'active' : ''} onClick={() => setReport('stock-in')}>Stock in</button><button className={report === 'stock-out' ? 'active' : ''} onClick={() => setReport('stock-out')}>Stock out</button></div>
      <section className="report-metrics"><article><span>Total materials</span><strong>{stats.totalMaterials}</strong></article><article><span>Available stock</span><strong>{stats.totalAvailable.toLocaleString()}</strong></article><article><span>Low stock</span><strong>{stats.lowStock}</strong></article><article><span>Out of stock</span><strong>{stats.outOfStock}</strong></article><article><span>Inventory value</span><strong>{formatCurrency(stats.inventoryValue)}</strong></article></section>
      <section className="panel print-report"><div className="panel-header"><div><p className="panel-kicker">Generated report</p><h3>{reportTitle}</h3></div><span className="report-date">{new Intl.DateTimeFormat('en-NG', { dateStyle: 'medium' }).format(new Date())}</span></div>
        <div className="records-toolbar"><SearchBar value={search} onChange={setSearch} placeholder={stockReport ? 'Search transactions' : 'Search materials'} />{stockReport ? <div className="filter-row"><input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} aria-label="Start date" /><input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} aria-label="End date" /></div> : <select value={category} onChange={(e) => setCategory(e.target.value)}><option>All</option>{categories.map((item) => <option key={item.id}>{item.name}</option>)}</select>}</div>
        <div className="table-wrap">{stockReport ? <table className="records-table"><thead><tr><th>Transaction</th><th>Material</th><th>Type</th><th>Quantity</th><th>Date</th><th>Details</th></tr></thead><tbody>{filteredTransactions.map((item) => <tr key={item.id}><td>{item.id}</td><td><strong>{item.materialName}</strong></td><td><span className={`status-pill ${item.type === 'in' ? 'success' : 'danger'}`}>{item.type === 'in' ? 'Stock in' : 'Stock out'}</span></td><td>{item.quantity}</td><td>{formatDate(item.date)}</td><td>{item.supplier || item.reason || '—'}{item.note ? ` · ${item.note}` : ''}</td></tr>)}</tbody></table> : <table className="records-table"><thead><tr><th>Material</th><th>Category</th><th>Available</th><th>Minimum</th><th>Unit price</th><th>Inventory value</th><th>Status</th></tr></thead><tbody>{filteredMaterials.map((item) => <tr key={item.id}><td><strong>{item.name}</strong><br/><small>{item.id}</small></td><td>{item.category}</td><td>{item.quantity} {item.unit}</td><td>{item.minimumStock} {item.unit}</td><td>{formatCurrency(item.unitPrice)}</td><td>{formatCurrency(item.quantity * item.unitPrice)}</td><td><span className={`status-pill ${getStockStatus(item) === 'Out of Stock' ? 'danger' : getStockStatus(item) === 'Low Stock' ? 'warning' : 'success'}`}>{getStockStatus(item)}</span></td></tr>)}</tbody></table>}{!(stockReport ? filteredTransactions.length : filteredMaterials.length) && <div className="empty-state"><Icon name="reports" size={26} /><strong>No report records</strong><span>Try changing the selected filters.</span></div>}</div>
      </section>
    </div>
  )
}
