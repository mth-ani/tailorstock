import Modal from './Modal'

export default function ConfirmDialog({ open, title = 'Confirm deletion', message, confirmLabel = 'Delete', onConfirm, onClose }) {
  if (!open) return null
  return (
    <Modal title={title} onClose={onClose} size="small">
      <div className="confirm-body"><p>{message}</p></div>
      <footer className="modal-actions">
        <button type="button" className="secondary-button modal-button" onClick={onClose}>Cancel</button>
        <button type="button" className="danger-button modal-button" onClick={onConfirm}>{confirmLabel}</button>
      </footer>
    </Modal>
  )
}
