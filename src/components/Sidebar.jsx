import Icon from './Icon'

const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'materials', label: 'Materials', icon: 'materials' },
  { id: 'categories', label: 'Categories', icon: 'categories' },
  { id: 'stock', label: 'Stock Management', icon: 'stock' },
  { id: 'suppliers', label: 'Suppliers', icon: 'suppliers' },
  { id: 'reports', label: 'Reports', icon: 'reports' },
]

export default function Sidebar({ activePage, onNavigate, isOpen, onClose }) {
  return (
    <>
      {isOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><span>T</span></div>
          <div>
            <div className="brand-name">TailorStock</div>
            <div className="brand-tagline">Inventory Studio</div>
          </div>
          <button className="icon-button sidebar-close" aria-label="Close navigation" onClick={onClose}>
            <Icon name="close" size={20} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <p className="nav-heading">Workspace</p>
          {navigation.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
              aria-current={activePage === item.id ? 'page' : undefined}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {activePage === item.id && <span className="nav-active-dot" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="workspace-avatar">TS</div>
          <div className="workspace-copy">
            <strong>Tailoring Studio</strong>
            <span>Administrator</span>
          </div>
          <button className="icon-button" aria-label="Open account menu"><Icon name="chevron" size={17} /></button>
        </div>
      </aside>
    </>
  )
}
