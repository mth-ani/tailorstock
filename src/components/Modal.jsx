import Icon from './Icon'

export default function Modal({ title, subtitle, onClose, children, size = 'medium' }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className={`modal modal-${size}`} role="dialog" aria-modal="true" aria-label={title}>
        <header className="modal-header">
          <div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close dialog"><Icon name="close" size={19} /></button>
        </header>
        {children}
      </section>
    </div>
  )
}
