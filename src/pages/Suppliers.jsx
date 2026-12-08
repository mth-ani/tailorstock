import { useState } from 'react'
import Icon from '../components/Icon'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import SearchBar from '../components/SearchBar'
import { generateId } from '../utils/idGenerator'
import { validateEmail } from '../utils/validation'

const blank = { name: '', phone: '', email: '', address: '', description: '' }

export default function Suppliers({ suppliers, setSuppliers, materials, setMaterials, notify }) {
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(null)
  const [details, setDetails] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const visible = suppliers.filter((item) => `${item.name} ${item.id} ${item.phone} ${item.email}`.toLowerCase().includes(search.toLowerCase()))
  const openAdd = () => setForm({ ...blank, id: null })
  const openEdit = (item) => setForm({ ...item })

  const submit = (event) => {
    event.preventDefault()
    if (!form.name.trim()) { notify('Supplier name is required.', 'error'); return }
    if (!validateEmail(form.email)) { notify('Enter a valid email address.', 'error'); return }
    if (suppliers.some((item) => item.id !== form.id && item.name.toLowerCase() === form.name.trim().toLowerCase())) { notify('A supplier with this name already exists.', 'error'); return }
    const record = { ...form, name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim(), address: form.address.trim(), description: form.description.trim() }
    if (form.id) {
      const oldName = suppliers.find((item) => item.id === form.id)?.name
      setSuppliers((items) => items.map((item) => item.id === form.id ? record : item))
      if (oldName !== record.name) setMaterials((items) => items.map((item) => item.supplier === oldName ? { ...item, supplier: record.name } : item))
      notify('Supplier updated successfully.')
    } else {
      setSuppliers((items) => [{ ...record, id: generateId(items, 'SUP') }, ...items])
      notify('Supplier added successfully.')
    }
    setForm(null)
  }

  const remove = () => {
    const inUse = materials.some((item) => item.supplier === deleteTarget.name)
    if (inUse) { notify('This supplier cannot be deleted because materials are assigned to it.', 'error'); setDeleteTarget(null); return }
    setSuppliers((items) => items.filter((item) => item.id !== deleteTarget.id))
    setMaterials((items) => items.filter((item) => item.supplier !== deleteTarget.name))
    notify('Supplier deleted successfully.')
    setDeleteTarget(null)
  }

  return (
    <div className="module-page">
      <div className="module-toolbar"><div><p className="section-kicker">Vendor directory</p><h2>Suppliers <span className="count-badge">{suppliers.length}</span></h2></div><button className="primary-button" type="button" onClick={openAdd}>+ Add supplier</button></div>
      <section className="panel records-panel"><div className="records-toolbar"><SearchBar value={search} onChange={setSearch} placeholder="Search supplier name or ID" /><span className="toolbar-summary">{visible.length} records</span></div><div className="table-wrap"><table className="records-table"><thead><tr><th>Supplier</th><th>ID</th><th>Phone</th><th>Email</th><th>Materials</th><th></th></tr></thead><tbody>{visible.map((item) => { const count = materials.filter((material) => material.supplier === item.name).length; return <tr key={item.id}><td><button type="button" className="table-name-button" onClick={() => setDetails(item)}>{item.name}</button></td><td>{item.id}</td><td>{item.phone || '—'}</td><td>{item.email || '—'}</td><td>{count}</td><td><div className="row-actions"><button type="button" onClick={() => setDetails(item)}><Icon name="chevron" size={16} /></button><button type="button" onClick={() => openEdit(item)}>Edit</button><button type="button" className="delete-action" onClick={() => setDeleteTarget(item)}>Delete</button></div></td></tr> })}</tbody></table>{!visible.length && <div className="empty-state"><Icon name="suppliers" size={26} /><strong>No suppliers found</strong><span>Try another search or add a supplier.</span></div>}</div></section>
      {form && <Modal title={form.id ? 'Edit supplier' : 'Add supplier'} onClose={() => setForm(null)}><form onSubmit={submit}><div className="form-grid"><label className="field full"><span>Supplier name *</span><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label className="field"><span>Phone number</span><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label><label className="field"><span>Email address</span><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label className="field full"><span>Business address</span><input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></label><label className="field full"><span>Description or notes</span><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label></div><footer className="modal-actions"><button type="button" className="secondary-button modal-button" onClick={() => setForm(null)}>Cancel</button><button type="submit" className="primary-button modal-button">{form.id ? 'Save changes' : 'Add supplier'}</button></footer></form></Modal>}
      {details && <Modal title={details.name} subtitle={`Supplier details · ${details.id}`} onClose={() => setDetails(null)}><div className="detail-grid"><div><span>Phone</span><strong>{details.phone || '—'}</strong></div><div><span>Email</span><strong>{details.email || '—'}</strong></div><div className="full"><span>Address</span><strong>{details.address || '—'}</strong></div><div className="full"><span>Notes</span><strong>{details.description || 'No notes provided.'}</strong></div><div className="full"><span>Associated materials</span><strong>{materials.filter((item) => item.supplier === details.name).map((item) => item.name).join(', ') || 'No associated materials.'}</strong></div></div><footer className="modal-actions"><button type="button" className="secondary-button modal-button" onClick={() => setDetails(null)}>Close</button><button type="button" className="primary-button modal-button" onClick={() => { setDetails(null); openEdit(details) }}>Edit supplier</button></footer></Modal>}
      <ConfirmDialog open={!!deleteTarget} message={`Delete “${deleteTarget?.name}”?`} onConfirm={remove} onClose={() => setDeleteTarget(null)} />
    </div>
  )
}
