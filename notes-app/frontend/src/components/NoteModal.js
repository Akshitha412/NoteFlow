import React, { useState, useEffect, useRef } from 'react';
import './NoteModal.css';

export default function NoteModal({ note, onSave, onClose, saving }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const titleRef = useRef(null);
  const isEdit = !!note;

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setDescription(note.description);
    }
    setTimeout(() => titleRef.current?.focus(), 50);
  }, [note]);

  const validate = () => {
    const e = {};
    if (!title.trim()) e.title = 'Title is required';
    if (!description.trim()) e.description = 'Description is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({ title: title.trim(), description: description.trim() });
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick} onKeyDown={handleKeyDown} role="dialog" aria-modal="true" aria-label={isEdit ? 'Edit note' : 'Create note'}>
      <div className="modal-box">
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? 'Edit Note' : 'New Note'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form" noValidate>
          <div className="field-group">
            <label className="field-label" htmlFor="note-title">Title</label>
            <input
              id="note-title"
              ref={titleRef}
              className={`field-input ${errors.title ? 'field-input--error' : ''}`}
              type="text"
              placeholder="Give your note a title…"
              value={title}
              onChange={(e) => { setTitle(e.target.value); setErrors((p) => ({ ...p, title: '' })); }}
              maxLength={200}
              disabled={saving}
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="note-desc">Description</label>
            <textarea
              id="note-desc"
              className={`field-textarea ${errors.description ? 'field-input--error' : ''}`}
              placeholder="Write your thoughts here…"
              value={description}
              onChange={(e) => { setDescription(e.target.value); setErrors((p) => ({ ...p, description: '' })); }}
              rows={5}
              disabled={saving}
            />
            {errors.description && <span className="field-error">{errors.description}</span>}
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn--ghost" onClick={onClose} disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary" disabled={saving}>
              {saving ? (
                <><span className="spinner spinner--sm" /> {isEdit ? 'Saving…' : 'Creating…'}</>
              ) : (
                isEdit ? 'Save Changes' : 'Create Note'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
