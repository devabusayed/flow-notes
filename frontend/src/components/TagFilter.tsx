import './TagFilter.css'

interface TagFilterProps {
  tags: string[]
  active: string | null
  onSelect: (tag: string | null) => void
}

export function TagFilter({ tags, active, onSelect }: TagFilterProps) {
  if (tags.length === 0) return null

  return (
    <div className="tag-filter">
      <button
        type="button"
        className={`tag-pill ${active === null ? 'active' : ''}`}
        onClick={() => onSelect(null)}
      >
        All
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          type="button"
          className={`tag-pill ${active === tag ? 'active' : ''}`}
          onClick={() => onSelect(active === tag ? null : tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  )
}
