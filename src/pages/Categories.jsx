import { useState } from 'react'
import Icon from '../components/Icon'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import SearchBar from '../components/SearchBar'
import { generateId } from '../utils/idGenerator'

export default function Categories({ categories, setCategories, materials, setMaterials, notify }) {
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const visible = categories.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
  const openAdd = () => setForm({ id: null, name: '', description: '' })
  const openEdit = (item) => setForm({ ...item })

  const submit = (event) => {
    event.preventDefault()
    const name = form.name.trim()
    if (!name) { notify('Category name is required.', 'error'); return }
    if (categories.some((item) => item.id !== form.id && item.name.toLowerCase() === name.toLowerCase())) { notify('A category with this name already exists.', 'error'); return }
    if (form.id) {
      const oldName = categories.find((item) => item.id === form.id)?.name
      setCategories((items) => items.map((item) => item.id === form.id ? { ...item, name, description: form.description.trim() } : item))
      if (oldName !== name) {
        setMaterials((items) => items.map((item) => item.category === oldName ? { ...item, category: name } : item))
      }
      notify('Category updated successfully.')
    } else {
      setCategories((items) => [...items, { id: generateId(items, 'CAT'), name, description: form.description.trim() }])
      notify('Category added successfully.')
    }
    setForm(null)
  }

  const remove = () => {
    const inUse = materials.some((item) => item.category === deleteTarget.name)
    if (inUse) { notify('This category cannot be deleted because materials are assigned to it.', 'error'); setDeleteTarget(null); return }
    setCategories((items) => items.filter((item) => item.id !== deleteTarget.id))
    notify('Category deleted successfully.')
    setDeleteTarget(null)
  }

  return (
    <div className="module-page">
      <div className="module-toolbar"><div><p className="section-kicker">Organization</p><h2>Categories <span className="count-badge">{categories.length}</span></h2></div><button className="primary-button" type="button" onClick={openAdd}>+ Add category</button></div>
      <section className="panel records-panel">
        <div className="records-toolbar"><SearchBar value={search} onChange={setSearch} placeholder="Search categories" /><span className="toolbar-summary">{visible.length} of {categories.length} categories</span></div>
        <div className="category-grid">{visible.map((item) => {
          const count = materials.filter((material) => material.category === item.name).length
          return <article className="category-card" key={item.id}><div className="category-card-icon"><Icon name="categories" size={20} /></div><div className="category-card-copy"><strong>{item.name}</strong><span>{item.description || 'Inventory category'}</span></div><span className="category-count">{count} {count === 1 ? 'material' : 'materials'}</span><div className="category-card-actions"><button type="button" onClick={() => openEdit(item)}>Edit</button><button type="button" className="delete-action" onClick={() => setDeleteTarget(item)}>Delete</button></div></article>
        })}</div>
        {!visible.length && <div className="empty-state"><Icon name="categories" size={26} /><strong>No categories found</strong><span>Try another search or add a category.</span></div>}
      </section>
      {form && <Modal title={form.id ? 'Edit category' : 'Add category'} onClose={() => setForm(null)}><form onSubmit={submit}><div className="form-grid"><label className="field full"><span>Category name *</span><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label className="field full"><span>Description</span><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label></div><footer className="modal-actions"><button type="button" className="secondary-button modal-button" onClick={() => setForm(null)}>Cancel</button><button type="submit" className="primary-button modal-button">{form.id ? 'Save changes' : 'Add category'}</button></footer></form></Modal>}
      <ConfirmDialog open={!!deleteTarget} message={`Delete “${deleteTarget?.name}”?`} onConfirm={remove} onClose={() => setDeleteTarget(null)} />
    </div>
  )
}
