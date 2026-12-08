import { useState } from 'react'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import PlaceholderPage from './pages/PlaceholderPage'
import './theme.css'

const pageTitles = {
  dashboard: 'Dashboard',
  materials: 'Materials',
  categories: 'Categories',
  stock: 'Stock Management',
  suppliers: 'Suppliers',
  reports: 'Reports',
}

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')

  const navigate = (pageId) => {
    setActivePage(pageId)
    setSidebarOpen(false)
  }

  return (
    <Layout
      activePage={activePage}
      onNavigate={navigate}
      sidebarOpen={sidebarOpen}
      onSidebarOpen={() => setSidebarOpen(true)}
      onSidebarClose={() => setSidebarOpen(false)}
      title={pageTitles[activePage]}
      searchValue={searchValue}
      onSearchChange={setSearchValue}
    >
      {activePage === 'dashboard'
        ? <Dashboard searchValue={searchValue} />
        : <PlaceholderPage title={pageTitles[activePage]} />}
    </Layout>
  )
}

export default App
