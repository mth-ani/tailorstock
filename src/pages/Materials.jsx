import { useMemo, useState } from 'react'
import Icon from '../components/Icon'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import SearchBar from '../components/SearchBar'
import { getStockStatus } from '../utils/calculations'
import { formatCurrency, formatDate, todayString } from '../utils/formatting'
import { generateId } from '../utils/idGenerator'

const emptyForm = { name: '', category: '', description: '', quantity: '', unit: '', unitPrice: '', supplier: '', minimumStock: '', dateAdded: todayString() }

export default function Materials({ materials, setMaterials, categories, suppliers, notify }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('All')
  const [sort, setSort] = useState('name')
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(null)
  const [details, setDetails] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = useMemo(() => materials.filter((item) => {
    const query = search.toLowerCase()
    return (!query || `${item.name} ${item.id}`.toLowerCase().includes(query))
      && (category === 'All' || item.category === category)
      && (status === 'All' || getStockStatus(item) === status)
  }).sort((a, b) => sort === 'quantity' ? b.quantity - a.quantity : sort === 'date' ? b.dateAdded.localeCompare(a.dateAdded) : a.name.localeCompare(b.name)), [materials, search, category, status, sort])

  const openAdd = () => { setEditing(null); setForm({ ...emptyForm, category: categories[0]?.name || '', supplier: suppliers[0]?.name || '' }) }
  const openEdit = (item) => { setEditing(item); setForm({ ...item }) }
  const closeForm = () => { setEditing(null); setForm(emptyForm) }

  const submit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.category || !form.unit.trim() || Number(form.quantity) < 0 || Number(form.unitPrice) < 0 || Number(form.minimumStock) < 0) {
      notify('Please complete required fields with valid values.', 'error'); return
    }
    const record = { ...form, name: form.name.trim(), quantity: Number(form.quantity), unitPrice: Number(form.unitPrice), minimumStock: Number(form.minimumStock) }
    if (editing) {
      setMaterials((items) => items.map((item) => item.id === editing.id ? { ...record, id: editing.id } : item))
      notify('Material updated successfully.')
    } else {
      setMaterials((items) => [{ ...record, id: generateId(items, 'MAT') }, ...items])
      notify('Material added successfully.')
    }
    closeForm()
  }

  const remove = () => {
    setMaterials((items) => items.filter((item) => item.id !== deleteTarget.id))
    notify('Material deleted successfully.')
    setDeleteTarget(null)
  }

  return (
    <div className="module-page">
      <div className="module-toolbar">
        <div><p className="section-kicker">Inventory library</p><h2>Materials <span className="count-badge">{materials.length}</span></h2></div>
        <button className="primary-button" type="button" onClick={openAdd}>+ Add material</button>
      </div>

      <section className="panel records-panel">
        <div className="records-toolbar">
          <SearchBar value={search} onChange={setSearch} placeholder="Search name or material ID" />
          <div className="filter-row">
            <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter category"><option>All</option>{categories.map((item) => <option key={item.id}>{item.name}</option>)}</select>
            <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter stock status"><option>All</option><option>In Stock</option><option>Low Stock</option><option>Out of Stock</option></select>
            <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort materials"><option value="name">Sort: Name</option><option value="quantity">Sort: Quantity</option><option value="date">Sort: Date</option></select>
          </div>
        </div>
        <div className="table-wrap">
          <table className="records-table">
            <thead><tr><th>Material</th><th>ID</th><th>Category</th><th>Quantity</th><th>Unit price</th><th>Supplier</th><th>Status</th><th></th></tr></thead>
            <tbody>{filtered.map((item) => {
              const stockStatus = getStockStatus(item)
              return <tr key={item.id}>
                <td><button className="table-name-button" type="button" onClick={() => setDetails(item)}>{item.name}</button></td>
                <td>{item.id}</td><td>{item.category}</td><td><strong>{item.quantity}</strong> {item.unit}</td><td>{formatCurrency(item.unitPrice)}</td><td>{item.supplier || '—'}</td>
                <td><span className={`status-pill ${stockStatus === 'Out of Stock' ? 'danger' : stockStatus === 'Low Stock' ? 'warning' : 'success'}`}>{stockStatus}</span></td>
                <td><div className="row-actions"><button type="button" onClick={() => setDetails(item)} aria-label="View material"><Icon name="chevron" size={16} /></button><button type="button" onClick={() => openEdit(item)} aria-label="Edit material">Edit</button><button type="button" className="delete-action" onClick={() => setDeleteTarget(item)} aria-label="Delete material">Delete</button></div></td>
              </tr>
            })}</tbody>
          </table>
          {!filtered.length && <div className="empty-state"><Icon name="box" size={26} /><strong>No materials found</strong><span>Adjust your search or add a new material.</span></div>}
        </div>
      </section>

      {(editing || form !== emptyForm) && <Modal title={editing ? 'Edit material' : 'Add new material'} subtitle="Maintain accurate inventory information" onClose={closeForm} size="large">
        <form onSubmit={submit}>
          <div className="form-grid">
            <label className="field full"><span>Material name *</span><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Linen fabric" /></label>
            <label className="field"><span>Category *</span><select required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option value="">Select category</option>{categories.map((item) => <option key={item.id}>{item.name}</option>)}</select></label>
            <label className="field"><span>Supplier</span><select value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })}><option value="">No supplier</option>{suppliers.map((item) => <option key={item.id}>{item.name}</option>)}</select></label>
            <label className="field"><span>Quantity *</span><input required type="number" min="0" step="1" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} /></label>
            <label className="field"><span>Unit *</span><input required value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} placeholder="yards, reels, pieces" /></label>
            <label className="field"><span>Unit price (₦) *</span><input required type="number" min="0" step="0.01" value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: e.target.value })} /></label>
            <label className="field"><span>Minimum stock *</span><input required type="number" min="0" step="1" value={form.minimumStock} onChange={(e) => setForm({ ...form, minimumStock: e.target.value })} /></label>
            <label className="field"><span>Date added *</span><input required type="date" value={form.dateAdded} onChange={(e) => setForm({ ...form, dateAdded: e.target.value })} /></label>
            <label className="field full"><span>Description</span><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Optional material description" /></label>
          </div>
          <footer className="modal-actions"><button type="button" className="secondary-button modal-button" onClick={closeForm}>Cancel</button><button type="submit" className="primary-button modal-button">{editing ? 'Save changes' : 'Add material'}</button></footer>
        </form>
      </Modal>}

      {details && <Modal title={details.name} subtitle={`Material details · ${details.id}`} onClose={() => setDetails(null)}>
        <div className="detail-grid"><div><span>Category</span><strong>{details.category}</strong></div><div><span>Quantity</span><strong>{details.quantity} {details.unit}</strong></div><div><span>Unit price</span><strong>{formatCurrency(details.unitPrice)}</strong></div><div><span>Minimum stock</span><strong>{details.minimumStock} {details.unit}</strong></div><div><span>Supplier</span><strong>{details.supplier || '—'}</strong></div><div><span>Date added</span><strong>{formatDate(details.dateAdded)}</strong></div><div className="full"><span>Description</span><strong>{details.description || 'No description provided.'}</strong></div></div>
        <footer className="modal-actions"><button type="button" className="secondary-button modal-button" onClick={() => setDetails(null)}>Close</button><button type="button" className="primary-button modal-button" onClick={() => { setDetails(null); openEdit(details) }}>Edit material</button></footer>
      </Modal>}
      <ConfirmDialog open={!!deleteTarget} message={`Delete “${deleteTarget?.name}”? This action cannot be undone.`} onConfirm={remove} onClose={() => setDeleteTarget(null)} />
    </div>
  )
}
