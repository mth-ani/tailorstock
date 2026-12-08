import { useCallback, useState } from 'react'
import Layout from './components/Layout'
import Toast from './components/Toast'
import Dashboard from './pages/Dashboard'
import Materials from './pages/Materials'
import Categories from './pages/Categories'
import StockManagement from './pages/StockManagement'
import Suppliers from './pages/Suppliers'
import Reports from './pages/Reports'
import useInventory from './hooks/useInventory'
import './theme.css'

const pageTitles = {
  dashboard: 'Dashboard', materials: 'Materials', categories: 'Categories',
  stock: 'Stock Management', suppliers: 'Suppliers', reports: 'Reports',
}

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [toast, setToast] = useState(null)
  const inventory = useInventory()

  const notify = useCallback((message, type = 'success') => setToast({ message, type }), [])
  const closeToast = useCallback(() => setToast(null), [])
  const navigate = (pageId) => { setActivePage(pageId); setSidebarOpen(false); setSearchValue('') }

  let page
  if (activePage === 'dashboard') page = <Dashboard searchValue={searchValue} inventory={inventory} onNavigate={navigate} />
  if (activePage === 'materials') page = <Materials {...inventory} notify={notify} />
  if (activePage === 'categories') page = <Categories {...inventory} notify={notify} />
  if (activePage === 'stock') page = <StockManagement {...inventory} notify={notify} />
  if (activePage === 'suppliers') page = <Suppliers {...inventory} notify={notify} />
  if (activePage === 'reports') page = <Reports {...inventory} />

  return (
    <>
      <Layout activePage={activePage} onNavigate={navigate} sidebarOpen={sidebarOpen}
        onSidebarOpen={() => setSidebarOpen(true)} onSidebarClose={() => setSidebarOpen(false)}
        title={pageTitles[activePage]} searchValue={searchValue} onSearchChange={setSearchValue}>{page}</Layout>
      <Toast toast={toast} onClose={closeToast} />
    </>
  )
}

export default App
