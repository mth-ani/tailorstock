export function validateEmail(value) {
  return !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export function toNumber(value) {
  const number = Number(value)
  return Number.isFinite(number) ? number : 0
}
