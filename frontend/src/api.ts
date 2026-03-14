import type { Note, NoteCreate } from './types'

const BASE = '/api'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error((err as { detail?: string }).detail ?? res.statusText)
  }
  if (res.status === 204) return undefined as T
  return res.json()
}

export const api = {
  health: () => request<{ status: string }>('/health'),

  listNotes: (params?: { tag?: string; q?: string }) => {
    const sp = new URLSearchParams()
    if (params?.tag) sp.set('tag', params.tag)
    if (params?.q) sp.set('q', params.q)
    const qs = sp.toString()
    return request<Note[]>(`/notes${qs ? `?${qs}` : ''}`)
  },

  getNote: (id: number) => request<Note>(`/notes/${id}`),

  createNote: (body: NoteCreate) =>
    request<Note>('/notes', {
      method: 'POST',
      body: JSON.stringify({
        title: body.title,
        content: body.content ?? '',
        tags: body.tags ?? [],
      }),
    }),

  updateNote: (id: number, body: Partial<NoteCreate>) =>
    request<Note>(`/notes/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    }),

  deleteNote: (id: number) =>
    request<void>(`/notes/${id}`, { method: 'DELETE' }),

  listTags: () => request<string[]>('/tags'),
}
