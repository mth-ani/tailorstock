import Icon from '../components/Icon'

export default function PlaceholderPage({ title }) {
  return (
    <section className="placeholder-page">
      <div className="placeholder-icon"><Icon name="layers" size={28} /></div>
      <h2>{title}</h2>
      <p>This module will be implemented in the next project phase.</p>
    </section>
  )
}
