import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout({ activePage, onNavigate, sidebarOpen, onSidebarOpen, onSidebarClose, title, searchValue, onSearchChange, children }) {
  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={onNavigate} isOpen={sidebarOpen} onClose={onSidebarClose} />
      <div className="main-column">
        <Topbar title={title} onMenuClick={onSidebarOpen} searchValue={searchValue} onSearchChange={onSearchChange} />
        <main className="main-content">{children}</main>
      </div>
    </div>
  )
}
