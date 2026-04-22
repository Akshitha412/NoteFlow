import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

export const fetchNotes = (search = '') =>
  API.get('/notes', { params: search ? { search } : {} }).then((r) => r.data.data);

export const createNote = (data) =>
  API.post('/notes', data).then((r) => r.data.data);

export const updateNote = (id, data) =>
  API.put(`/notes/${id}`, data).then((r) => r.data.data);

export const deleteNote = (id) =>
  API.delete(`/notes/${id}`).then((r) => r.data);
