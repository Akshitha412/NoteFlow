import { useState, useCallback, useRef } from 'react';
import { fetchNotes, createNote, updateNote, deleteNote } from '../api';

export function useNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState({ fetch: false, save: false, delete: null });
  const [error, setError] = useState(null);
  const searchRef = useRef('');

  const load = useCallback(async (search = '') => {
    searchRef.current = search;
    setLoading((l) => ({ ...l, fetch: true }));
    setError(null);
    try {
      const data = await fetchNotes(search);
      setNotes(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load notes');
    } finally {
      setLoading((l) => ({ ...l, fetch: false }));
    }
  }, []);

  const add = useCallback(async (payload) => {
    setLoading((l) => ({ ...l, save: true }));
    setError(null);
    try {
      const note = await createNote(payload);
      setNotes((prev) => [note, ...prev]);
      return note;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create note';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading((l) => ({ ...l, save: false }));
    }
  }, []);

  const edit = useCallback(async (id, payload) => {
    setLoading((l) => ({ ...l, save: true }));
    setError(null);
    try {
      const updated = await updateNote(id, payload);
      setNotes((prev) => prev.map((n) => (n._id === id ? updated : n)));
      return updated;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update note';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading((l) => ({ ...l, save: false }));
    }
  }, []);

  const remove = useCallback(async (id) => {
    setLoading((l) => ({ ...l, delete: id }));
    setError(null);
    try {
      await deleteNote(id);
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete note');
    } finally {
      setLoading((l) => ({ ...l, delete: null }));
    }
  }, []);

  return { notes, loading, error, load, add, edit, remove, setError };
}
