import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import { useNotes } from './hooks/useNotes';
import NoteCard from './components/NoteCard';
import NoteModal from './components/NoteModal';
import SearchBar from './components/SearchBar';
import Toast from './components/Toast';
import ConfirmDialog from './components/ConfirmDialog';

export default function App() {
  const { notes, loading, error, load, add, edit, remove, setError } = useNotes();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [toast, setToast] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Initial load
  useEffect(() => { load(); }, [load]);

  const showToast = (message, type = 'error') => setToast({ message, type });
  const dismissToast = () => setToast(null);

  // ── Search
  const handleSearch = useCallback((q) => {
    setSearchQuery(q);
    load(q);
  }, [load]);

  // ── Create
  const handleOpenCreate = () => {
    setEditingNote(null);
    setModalOpen(true);
  };

  // ── Edit
  const handleOpenEdit = (note) => {
    setEditingNote(note);
    setModalOpen(true);
  };

  // ── Save (create or update)
  const handleSave = async (payload) => {
    try {
      if (editingNote) {
        await edit(editingNote._id, payload);
        showToast('Note updated successfully!', 'success');
      } else {
        await add(payload);
        showToast('Note created!', 'success');
      }
      setModalOpen(false);
      setEditingNote(null);
    } catch (err) {
      showToast(err.message);
    }
  };

  // ── Delete (with confirm)
  const handleDeleteRequest = (id) => setConfirmId(id);

  const handleDeleteConfirm = async () => {
    const id = confirmId;
    setConfirmId(null);
    await remove(id);
    if (!error) showToast('Note deleted.', 'success');
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setEditingNote(null);
  };

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-dot" />
            <h1 className="brand-name">Notable</h1>
          </div>
          <button className="btn btn--primary new-btn" onClick={handleOpenCreate}>
            <PlusIcon /> New Note
          </button>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="app-main">
        {/* Toolbar */}
        <div className="toolbar">
          <SearchBar onSearch={handleSearch} />
          <p className="notes-count">
            {!loading.fetch && (
              notes.length === 0
                ? searchQuery ? 'No results' : 'No notes yet'
                : `${notes.length} note${notes.length !== 1 ? 's' : ''}`
            )}
          </p>
        </div>

        {/* Error banner */}
        {error && !toast && (
          <div className="error-banner" role="alert">
            <span>⚠ {error}</span>
            <button onClick={() => setError(null)} aria-label="Dismiss error">✕</button>
          </div>
        )}

        {/* Loading skeleton */}
        {loading.fetch ? (
          <div className="notes-grid">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton-card">
                <div className="skeleton skeleton--title" />
                <div className="skeleton skeleton--line" />
                <div className="skeleton skeleton--line skeleton--short" />
                <div className="skeleton skeleton--footer" />
              </div>
            ))}
          </div>
        ) : notes.length === 0 ? (
          <EmptyState onAdd={handleOpenCreate} hasSearch={!!searchQuery} />
        ) : (
          <div className="notes-grid">
            {notes.map((note) => (
              <NoteCard
                key={note._id}
                note={note}
                onEdit={handleOpenEdit}
                onDelete={handleDeleteRequest}
                deleting={loading.delete === note._id}
              />
            ))}
          </div>
        )}
      </main>

      {/* ── Modals & Overlays ── */}
      {modalOpen && (
        <NoteModal
          note={editingNote}
          onSave={handleSave}
          onClose={handleModalClose}
          saving={loading.save}
        />
      )}

      {confirmId && (
        <ConfirmDialog
          message="This note will be permanently deleted. Are you sure?"
          onConfirm={handleDeleteConfirm}
          onCancel={() => setConfirmId(null)}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onDismiss={dismissToast}
        />
      )}
    </div>
  );
}

function EmptyState({ onAdd, hasSearch }) {
  return (
    <div className="empty-state">
      <div className="empty-illustration">
        <NoteIllustration />
      </div>
      <h2 className="empty-title">
        {hasSearch ? 'No notes found' : 'Nothing here yet'}
      </h2>
      <p className="empty-sub">
        {hasSearch
          ? 'Try a different search term'
          : 'Create your first note to get started'}
      </p>
      {!hasSearch && (
        <button className="btn btn--primary" onClick={onAdd}>
          <PlusIcon /> Create a Note
        </button>
      )}
    </div>
  );
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  );
}

function NoteIllustration() {
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="8" width="52" height="56" rx="6" fill="#1f1f1f" stroke="#2a2a2a" strokeWidth="1.5"/>
      <rect x="10" y="8" width="52" height="56" rx="6" fill="none" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="22" y1="26" x2="50" y2="26" stroke="#555" strokeWidth="2" strokeLinecap="round"/>
      <line x1="22" y1="34" x2="50" y2="34" stroke="#444" strokeWidth="2" strokeLinecap="round"/>
      <line x1="22" y1="42" x2="38" y2="42" stroke="#444" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="53" cy="53" r="12" fill="#e8c97e"/>
      <line x1="53" y1="48" x2="53" y2="58" stroke="#1a1200" strokeWidth="2.2" strokeLinecap="round"/>
      <line x1="48" y1="53" x2="58" y2="53" stroke="#1a1200" strokeWidth="2.2" strokeLinecap="round"/>
    </svg>
  );
}
