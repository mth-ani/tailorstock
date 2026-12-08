export function generateId(items, prefix) {
  const numbers = items.map((item) => {
    const match = String(item.id || '').match(/(\d+)$/)
    return match ? Number(match[1]) : 0
  })
  const next = numbers.length ? Math.max(...numbers) + 1 : 1
  return `${prefix}-${String(next).padStart(3, '0')}`
}
