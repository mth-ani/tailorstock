import Icon from './Icon'

export default function Topbar({ title, onMenuClick, searchValue, onSearchChange }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button menu-button" aria-label="Open navigation" onClick={onMenuClick}>
          <Icon name="menu" size={22} />
        </button>
        <div>
          <p className="topbar-eyebrow">Tailoring workshop</p>
          <h1>{title}</h1>
        </div>
      </div>

      <div className="topbar-actions">
        <label className="search-box">
          <Icon name="search" size={18} />
          <input
            type="search"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search inventory"
            aria-label="Search inventory"
          />
        </label>
        <button className="icon-button notification-button" aria-label="View notifications">
          <Icon name="bell" size={20} />
          <span className="notification-dot" />
        </button>
        <div className="topbar-profile" aria-label="Current user">
          <div className="profile-avatar">SA</div>
          <div className="profile-copy">
            <strong>System Administrator</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  )
}
