export const dashboardStats = {
  totalMaterials: 48,
  categories: 5,
  availableStock: 2846,
  lowStock: 7,
  outOfStock: 3,
}

export const recentActivities = [
  { id: 1, type: 'in', title: 'Ankara Cotton Fabric', detail: 'Stock received', quantity: '+120 yards', user: 'Amina Yusuf', time: '12 minutes ago', tone: 'green' },
  { id: 2, type: 'out', title: 'Sewing Thread – Black', detail: 'Stock issued', quantity: '-18 reels', user: 'Daniel Obi', time: '38 minutes ago', tone: 'rose' },
  { id: 3, type: 'in', title: 'Brass Zippers', detail: 'Stock received', quantity: '+300 pieces', user: 'Amina Yusuf', time: '2 hours ago', tone: 'green' },
  { id: 4, type: 'out', title: 'Silk Fabric – Emerald', detail: 'Stock issued', quantity: '-24 yards', user: 'Daniel Obi', time: '4 hours ago', tone: 'rose' },
  { id: 5, type: 'in', title: 'Tailoring Needles', detail: 'Stock received', quantity: '+50 packs', user: 'Amina Yusuf', time: 'Yesterday', tone: 'green' },
]

export const inventorySummary = [
  { name: 'Fabrics', total: 18, quantity: 1384, percent: 49, color: '#b68a65' },
  { name: 'Threads', total: 12, quantity: 742, percent: 26, color: '#7d9c88' },
  { name: 'Fasteners', total: 9, quantity: 468, percent: 16, color: '#b5a18f' },
  { name: 'Sewing Tools', total: 6, quantity: 183, percent: 7, color: '#8d88a3' },
  { name: 'Accessories', total: 3, quantity: 69, percent: 2, color: '#c8ad88' },
]

export const stockAlerts = [
  { id: 'MT-023', name: 'Silk Fabric – Ivory', category: 'Fabrics', quantity: 8, minimum: 20, unit: 'yards' },
  { id: 'MT-031', name: 'Polyester Thread – White', category: 'Threads', quantity: 12, minimum: 25, unit: 'reels' },
  { id: 'MT-044', name: 'Tailoring Chalk', category: 'Accessories', quantity: 0, minimum: 15, unit: 'boxes' },
]
