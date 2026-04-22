import React from 'react';
import './NoteCard.css';

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function NoteCard({ note, onEdit, onDelete, deleting }) {
  return (
    <article className={`note-card ${deleting ? 'note-card--deleting' : ''}`}>
      <div className="note-card__body">
        <h3 className="note-card__title">{note.title}</h3>
        <p className="note-card__desc">{note.description}</p>
      </div>
      <footer className="note-card__footer">
        <time className="note-card__date" dateTime={note.createdAt}>
          {formatDate(note.createdAt)}
        </time>
        <div className="note-card__actions">
          <button
            className="btn btn--ghost note-btn"
            onClick={() => onEdit(note)}
            disabled={deleting}
            aria-label="Edit note"
          >
            <EditIcon /> Edit
          </button>
          <button
            className="btn btn--danger note-btn"
            onClick={() => onDelete(note._id)}
            disabled={deleting}
            aria-label="Delete note"
          >
            {deleting
              ? <><span className="spinner spinner--sm" style={{ borderTopColor: 'var(--danger)', borderColor: 'rgba(212,84,74,0.2)' }} /> Deleting…</>
              : <><TrashIcon /> Delete</>}
          </button>
        </div>
      </footer>
    </article>
  );
}

function EditIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6l-1 14H6L5 6"/>
      <path d="M10 11v6M14 11v6"/>
      <path d="M9 6V4h6v2"/>
    </svg>
  );
}
