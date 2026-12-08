import Icon from './Icon'

export default function SearchBar({ value, onChange, placeholder = 'Search records' }) {
  return (
    <label className="table-search">
      <Icon name="search" size={17} />
      <input type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
    </label>
  )
}
