import { useMemo, useState } from 'react'
import Icon from '../components/Icon'
import Modal from '../components/Modal'
import SearchBar from '../components/SearchBar'
import { generateId } from '../utils/idGenerator'
import { formatDate, todayString } from '../utils/formatting'

const stockReasons = ['Tailoring production', 'Customer order', 'Internal use', 'Damaged materials', 'Other']

export default function StockManagement({ materials, setMaterials, transactions, setTransactions, suppliers, notify }) {
  const [movement, setMovement] = useState(null)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [dateFilter, setDateFilter] = useState('')
  const [form, setForm] = useState({ materialId: '', quantity: '', date: todayString(), supplier: '', reason: '', note: '' })

  const openMovement = (type) => setMovement(type)
  const closeMovement = () => { setMovement(null); setForm({ materialId: '', quantity: '', date: todayString(), supplier: '', reason: '', note: '' }) }

  const submit = (event) => {
    event.preventDefault()
    const material = materials.find((item) => item.id === form.materialId)
    const quantity = Number(form.quantity)
    if (!material) { notify('Select a material.', 'error'); return }
    if (!Number.isFinite(quantity) || quantity <= 0) { notify('Enter a valid quantity greater than zero.', 'error'); return }
    if (!form.date) { notify('Transaction date is required.', 'error'); return }
    if (movement === 'out' && quantity > material.quantity) { notify(`Only ${material.quantity} ${material.unit} is available.`, 'error'); return }
    if (movement === 'out' && !form.reason) { notify('Select a stock-out reason.', 'error'); return }

    const nextQuantity = movement === 'in' ? material.quantity + quantity : material.quantity - quantity
    setMaterials((items) => items.map((item) => item.id === material.id ? { ...item, quantity: nextQuantity } : item))
    setTransactions((items) => [{
      id: generateId(items, 'TRX'), type: movement, materialId: material.id, materialName: material.name,
      quantity, date: form.date, supplier: movement === 'in' ? form.supplier : '', reason: movement === 'out' ? form.reason : '', note: form.note.trim()
    }, ...items])
    notify(movement === 'in' ? 'Stock received and quantity updated.' : 'Stock issued and quantity updated.')
    closeMovement()
  }

  const visible = useMemo(() => transactions.filter((item) => {
    const query = search.toLowerCase()
    return (!query || `${item.materialName} ${item.id} ${item.reason} ${item.supplier}`.toLowerCase().includes(query))
      && (typeFilter === 'All' || item.type === typeFilter)
      && (!dateFilter || item.date === dateFilter)
  }), [transactions, search, typeFilter, dateFilter])

  return (
    <div className="module-page">
      <div className="module-toolbar"><div><p className="section-kicker">Inventory movements</p><h2>Stock Management</h2></div><div className="toolbar-actions"><button className="stock-out-button" type="button" onClick={() => openMovement('out')}><Icon name="arrowUp" size={17} /> Stock out</button><button className="primary-button" type="button" onClick={() => openMovement('in')}><Icon name="arrowDown" size={17} /> Stock in</button></div></div>
      <section className="stock-summary-grid"><article className="stock-summary-card"><span>Stock received</span><strong>{transactions.filter((item) => item.type === 'in').reduce((sum, item) => sum + item.quantity, 0).toLocaleString()}</strong><small>Recorded units</small></article><article className="stock-summary-card"><span>Stock issued</span><strong>{transactions.filter((item) => item.type === 'out').reduce((sum, item) => sum + item.quantity, 0).toLocaleString()}</strong><small>Recorded units</small></article><article className="stock-summary-card"><span>Transactions</span><strong>{transactions.length}</strong><small>Complete history</small></article></section>
      <section className="panel records-panel"><div className="records-toolbar"><SearchBar value={search} onChange={setSearch} placeholder="Search transactions or material" /><div className="filter-row"><select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}><option value="All">All types</option><option value="in">Stock in</option><option value="out">Stock out</option></select><input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} aria-label="Filter by date" /></div></div><div className="table-wrap"><table className="records-table"><thead><tr><th>Transaction</th><th>Material</th><th>Type</th><th>Quantity</th><th>Date</th><th>Details</th></tr></thead><tbody>{visible.map((item) => { const material = materials.find((record) => record.id === item.materialId); return <tr key={item.id}><td>{item.id}</td><td><strong>{item.materialName}</strong></td><td><span className={`status-pill ${item.type === 'in' ? 'success' : 'danger'}`}>{item.type === 'in' ? 'Stock in' : 'Stock out'}</span></td><td><strong>{item.quantity}</strong> {material?.unit || ''}</td><td>{formatDate(item.date)}</td><td>{item.type === 'in' ? item.supplier || '—' : item.reason || '—'}{item.note ? ` · ${item.note}` : ''}</td></tr> })}</tbody></table>{!visible.length && <div className="empty-state"><Icon name="stock" size={26} /><strong>No transactions found</strong><span>Adjust the filters or record a stock movement.</span></div>}</div></section>
      {movement && <Modal title={movement === 'in' ? 'Record stock in' : 'Record stock out'} subtitle={movement === 'in' ? 'Add received materials to inventory' : 'Issue materials for approved use'} onClose={closeMovement}><form onSubmit={submit}><div className="form-grid"><label className="field full"><span>Material *</span><select required value={form.materialId} onChange={(e) => setForm({ ...form, materialId: e.target.value })}><option value="">Select material</option>{materials.map((item) => <option key={item.id} value={item.id}>{item.name} — {item.quantity} {item.unit} available</option>)}</select></label><label className="field"><span>Quantity *</span><input required type="number" min="0.01" step="0.01" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} /></label><label className="field"><span>Transaction date *</span><input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>{movement === 'in' ? <label className="field full"><span>Supplier</span><select value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })}><option value="">Select supplier</option>{suppliers.map((item) => <option key={item.id}>{item.name}</option>)}</select></label> : <label className="field full"><span>Reason *</span><select required value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })}><option value="">Select reason</option>{stockReasons.map((reason) => <option key={reason}>{reason}</option>)}</select></label>}<label className="field full"><span>Notes</span><textarea value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Optional transaction note" /></label></div><footer className="modal-actions"><button type="button" className="secondary-button modal-button" onClick={closeMovement}>Cancel</button><button type="submit" className={movement === 'in' ? 'primary-button modal-button' : 'stock-out-button modal-button'}>{movement === 'in' ? 'Record stock in' : 'Record stock out'}</button></footer></form></Modal>}
    </div>
  )
}
