import { useEffect } from 'react'
import Icon from './Icon'

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(onClose, 3200)
    return () => window.clearTimeout(timer)
  }, [toast, onClose])

  if (!toast) return null
  return (
    <div className={`toast toast-${toast.type || 'success'}`} role="status">
      <Icon name={toast.type === 'error' ? 'alert' : 'check'} size={18} />
      <span>{toast.message}</span>
      <button type="button" onClick={onClose} aria-label="Dismiss notification"><Icon name="close" size={15} /></button>
    </div>
  )
}
