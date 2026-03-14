"""
Flow Notes - FastAPI Backend
REST API for notes with tags and persistence.
"""
from datetime import datetime
from typing import Optional
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# In-memory store (replace with DB in production)
notes_store: list[dict] = []
next_id = 1


class NoteCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    content: str = Field(default="", max_length=10000)
    tags: list[str] = Field(default_factory=list, max_length=10)


class NoteUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    content: Optional[str] = Field(None, max_length=10000)
    tags: Optional[list[str]] = Field(None, max_length=10)


class NoteResponse(BaseModel):
    id: int
    title: str
    content: str
    tags: list[str]
    created_at: str
    updated_at: str


@asynccontextmanager
async def lifespan(app: FastAPI):
    global next_id
    # Seed demo note
    if not notes_store:
        notes_store.append({
            "id": 1,
            "title": "Welcome to Flow Notes",
            "content": "Capture ideas quickly. Add tags to organize. Search and filter with ease.",
            "tags": ["welcome", "getting-started"],
            "created_at": datetime.utcnow().isoformat() + "Z",
            "updated_at": datetime.utcnow().isoformat() + "Z",
        })
        next_id = 2
    yield


app = FastAPI(
    title="Flow Notes API",
    description="REST API for the Flow Notes web app",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _note_to_response(note: dict) -> NoteResponse:
    return NoteResponse(
        id=note["id"],
        title=note["title"],
        content=note["content"],
        tags=note["tags"],
        created_at=note["created_at"],
        updated_at=note["updated_at"],
    )


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "flow-notes-api"}


@app.get("/api/notes", response_model=list[NoteResponse])
def list_notes(tag: Optional[str] = None, q: Optional[str] = None):
    result = list(notes_store)
    if tag:
        result = [n for n in result if tag in n["tags"]]
    if q:
        ql = q.lower()
        result = [
            n for n in result
            if ql in n["title"].lower() or ql in n["content"].lower()
            or any(ql in t.lower() for t in n["tags"])
        ]
    return [_note_to_response(n) for n in result]


@app.get("/api/notes/{note_id}", response_model=NoteResponse)
def get_note(note_id: int):
    for n in notes_store:
        if n["id"] == note_id:
            return _note_to_response(n)
    raise HTTPException(status_code=404, detail="Note not found")


@app.post("/api/notes", response_model=NoteResponse, status_code=201)
def create_note(note: NoteCreate):
    global next_id
    now = datetime.utcnow().isoformat() + "Z"
    new_note = {
        "id": next_id,
        "title": note.title,
        "content": note.content,
        "tags": list(note.tags),
        "created_at": now,
        "updated_at": now,
    }
    notes_store.append(new_note)
    next_id += 1
    return _note_to_response(new_note)


@app.patch("/api/notes/{note_id}", response_model=NoteResponse)
def update_note(note_id: int, payload: NoteUpdate):
    for n in notes_store:
        if n["id"] == note_id:
            if payload.title is not None:
                n["title"] = payload.title
            if payload.content is not None:
                n["content"] = payload.content
            if payload.tags is not None:
                n["tags"] = list(payload.tags)
            n["updated_at"] = datetime.utcnow().isoformat() + "Z"
            return _note_to_response(n)
    raise HTTPException(status_code=404, detail="Note not found")


@app.delete("/api/notes/{note_id}", status_code=204)
def delete_note(note_id: int):
    global notes_store
    for i, n in enumerate(notes_store):
        if n["id"] == note_id:
            notes_store.pop(i)
            return
    raise HTTPException(status_code=404, detail="Note not found")


@app.get("/api/tags")
def list_tags():
    tags: set[str] = set()
    for n in notes_store:
        tags.update(n["tags"])
    return sorted(tags)
