import { useState } from 'react'
import type { Note, NoteCreate } from '../types'
import './NoteCard.css'

interface NoteCardProps {
  note: Note
  isEditing: boolean
  onEdit: () => void
  onCancel: () => void
  onSave: (payload: Partial<NoteCreate>) => void
  onDelete: () => void
}

export function NoteCard({ note, isEditing, onEdit, onCancel, onSave, onDelete }: NoteCardProps) {
  const [title, setTitle] = useState(note.title)
  const [content, setContent] = useState(note.content)
  const [tagInput, setTagInput] = useState(note.tags.join(', '))

  const tags = tagInput
    .split(/[\s,]+/)
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)

  const handleSave = () => {
    const t = title.trim()
    if (!t) return
    onSave({ title: t, content: content.trim(), tags })
  }

  const formatDate = (s: string) => {
    try {
      const d = new Date(s)
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    } catch {
      return ''
    }
  }

  if (isEditing) {
    return (
      <article className="note-card note-card-edit">
        <input
          type="text"
          className="note-card-edit-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={200}
          autoFocus
        />
        <textarea
          className="note-card-edit-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={3}
          maxLength={10000}
        />
        <input
          type="text"
          className="note-card-edit-tags"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          placeholder="Tags"
        />
        <div className="note-card-actions">
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn-primary" onClick={handleSave}>
            Save
          </button>
        </div>
      </article>
    )
  }

  return (
    <article className="note-card">
      <h3 className="note-card-title">{note.title}</h3>
      {note.content ? <p className="note-card-content">{note.content}</p> : null}
      {note.tags.length > 0 ? (
        <div className="note-card-tags">
          {note.tags.map((tag) => (
            <span key={tag} className="note-tag">
              {tag}
            </span>
          ))}
        </div>
      ) : null}
      <footer className="note-card-footer">
        <time className="note-card-date" dateTime={note.updated_at}>
          {formatDate(note.updated_at)}
        </time>
        <div className="note-card-buttons">
          <button type="button" className="btn-icon" onClick={onEdit} aria-label="Edit note">
            ✎
          </button>
          <button type="button" className="btn-icon btn-icon-danger" onClick={onDelete} aria-label="Delete note">
            ×
          </button>
        </div>
      </footer>
    </article>
  )
}
