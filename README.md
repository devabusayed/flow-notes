# Flow Notes

A full-stack **notes app** with tags and search: **Python (FastAPI)** backend and **React + TypeScript** frontend.

## Screenshots

**Home — search, filters, and create form**

![Flow Notes Home](screenshots/flow-notes-home.png)

**App with notes and tag filters**

![Flow Notes with notes](screenshots/flow-notes-with-notes.png)

## Tech Stack

- **Backend:** Python 3.11+, FastAPI, Pydantic
- **Frontend:** React 18, TypeScript, Vite
- **UI:** Custom CSS (DM Serif Display + Outfit), dark theme with gold accents

## Features

- Create, edit, and delete notes
- Add tags and filter by tag
- Search by title, content, or tags
- Responsive layout

## Prerequisites

- Python 3.11+
- Node.js 18+

## Quick Start

### 1. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 2. Frontend

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## API

- `GET /api/health` — Health check
- `GET /api/notes?tag=&q=` — List notes (optional filter and search)
- `GET /api/notes/:id` — Get one note
- `POST /api/notes` — Create note
- `PATCH /api/notes/:id` — Update note
- `DELETE /api/notes/:id` — Delete note
- `GET /api/tags` — List all tags

## License

MIT
