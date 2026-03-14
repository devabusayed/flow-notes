import { useEffect, useState } from 'react'
import { api } from './api'
import './App.css'
import type { Note, NoteCreate } from './types'
import { Header } from './components/Header'
import { NoteForm } from './components/NoteForm'
import { NoteCard } from './components/NoteCard'
import { TagFilter } from './components/TagFilter'
import { SearchBar } from './components/SearchBar'

function App() {
  const [notes, setNotes] = useState<Note[]>([])
  const [tags, setTags] = useState<string[]>([])
  const [filterTag, setFilterTag] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)

  const fetchNotes = async () => {
    try {
      setError(null)
      const data = await api.listNotes({
        tag: filterTag ?? undefined,
        q: search || undefined,
      })
      setNotes(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load notes')
      setNotes([])
    } finally {
      setLoading(false)
    }
  }

  const fetchTags = async () => {
    try {
      const data = await api.listTags()
      setTags(data)
    } catch {
      setTags([])
    }
  }

  useEffect(() => {
    fetchNotes()
  }, [filterTag, search])

  useEffect(() => {
    fetchTags()
  }, [notes])

  const handleCreate = async (payload: NoteCreate) => {
    try {
      await api.createNote(payload)
      await fetchNotes()
      await fetchTags()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to create note')
    }
  }

  const handleUpdate = async (id: number, payload: Partial<NoteCreate>) => {
    try {
      await api.updateNote(id, payload)
      setEditingId(null)
      await fetchNotes()
      await fetchTags()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to update note')
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await api.deleteNote(id)
      if (editingId === id) setEditingId(null)
      await fetchNotes()
      await fetchTags()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to delete note')
    }
  }

  return (
    <div className="app">
      <Header />
      <main className="main">
        <section className="controls">
          <SearchBar value={search} onChange={setSearch} placeholder="Search notes…" />
          <TagFilter tags={tags} active={filterTag} onSelect={setFilterTag} />
        </section>

        <NoteForm onSubmit={handleCreate} />

        {error && (
          <div className="banner banner-error" role="alert">
            {error}
          </div>
        )}

        {loading ? (
          <div className="loading">Loading notes…</div>
        ) : notes.length === 0 ? (
          <div className="empty">
            <p className="empty-title">No notes yet</p>
            <p className="empty-desc">Create one above to get started.</p>
          </div>
        ) : (
          <ul className="note-grid">
            {notes.map((note) => (
              <li key={note.id}>
                <NoteCard
                  note={note}
                  isEditing={editingId === note.id}
                  onEdit={() => setEditingId(note.id)}
                  onCancel={() => setEditingId(null)}
                  onSave={(payload) => handleUpdate(note.id, payload)}
                  onDelete={() => handleDelete(note.id)}
                />
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}

export default App
