import { useState } from 'react'
import type { NoteCreate } from '../types'
import './NoteForm.css'

interface NoteFormProps {
  onSubmit: (payload: NoteCreate) => void
}

export function NoteForm({ onSubmit }: NoteFormProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tagInput, setTagInput] = useState('')

  const tags = tagInput
    .split(/[\s,]+/)
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const t = title.trim()
    if (!t) return
    onSubmit({ title: t, content: content.trim(), tags })
    setTitle('')
    setContent('')
    setTagInput('')
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="note-form-title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Note title"
        aria-label="Note title"
        maxLength={200}
      />
      <textarea
        className="note-form-content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Add details (optional)"
        aria-label="Note content"
        rows={2}
        maxLength={10000}
      />
      <input
        type="text"
        className="note-form-tags"
        value={tagInput}
        onChange={(e) => setTagInput(e.target.value)}
        placeholder="Tags: work, ideas, …"
        aria-label="Tags"
      />
      <button type="submit" className="note-form-submit">
        Add note
      </button>
    </form>
  )
}
