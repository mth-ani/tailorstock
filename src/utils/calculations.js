export function getStockStatus(material) {
  const quantity = Number(material.quantity) || 0
  const minimum = Number(material.minimumStock) || 0
  if (quantity <= 0) return 'Out of Stock'
  if (quantity <= minimum) return 'Low Stock'
  return 'In Stock'
}

export function getInventoryStats(materials, suppliers = []) {
  const totalAvailable = materials.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
  const inventoryValue = materials.reduce((sum, item) => sum + (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0), 0)
  return {
    totalMaterials: materials.length,
    totalSuppliers: suppliers.length,
    totalAvailable,
    lowStock: materials.filter((item) => getStockStatus(item) === 'Low Stock').length,
    outOfStock: materials.filter((item) => getStockStatus(item) === 'Out of Stock').length,
    inventoryValue,
  }
}
