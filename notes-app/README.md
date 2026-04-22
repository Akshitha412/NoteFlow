# 📝 Notable — Full-Stack Notes App

A full-stack Notes application built with **React**, **Express**, and **MongoDB**.

---

## 🗂 Project Structure

```
notes-app/
├── backend/          # Express + MongoDB API
│   ├── models/
│   │   └── Note.js
│   ├── routes/
│   │   └── notes.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── frontend/         # React app
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── NoteCard.js / .css
    │   │   ├── NoteModal.js / .css
    │   │   ├── SearchBar.js / .css
    │   │   ├── Toast.js / .css
    │   │   └── ConfirmDialog.js / .css
    │   ├── hooks/
    │   │   └── useNotes.js
    │   ├── api.js
    │   ├── App.js / .css
    │   ├── index.js
    │   └── index.css
    ├── .env.example
    └── package.json
```

---

## ✅ Features

| Feature | Details |
|---|---|
| **Create Note** | Modal form with title + description, stored in MongoDB |
| **Read Notes** | All notes listed in a responsive grid with title, description, date |
| **Update Note** | Edit modal pre-populated with existing data |
| **Delete Note** | Confirm dialog → immediate UI update |
| **Search Notes** | Server-side search by title (debounced, 350ms) |
| **Loading States** | Skeleton loaders on fetch, spinners on save/delete |
| **Toast Notifications** | Success and error feedback |
| **Responsive Design** | Mobile-first, works on all screen sizes |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB running locally **or** a MongoDB Atlas connection string

---

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/notesapp
PORT=5000
```

Start the server:
```bash
npm run dev      # development (nodemon)
# or
npm start        # production
```

The API runs on **http://localhost:5000**

---

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

The `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the React app:
```bash
npm start
```

The app runs on **http://localhost:3000**

---

## 🔌 API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notes` | Get all notes |
| GET | `/api/notes?search=query` | Search notes by title |
| GET | `/api/notes/:id` | Get single note |
| POST | `/api/notes` | Create note |
| PUT | `/api/notes/:id` | Update note |
| DELETE | `/api/notes/:id` | Delete note |

**Request body (POST / PUT):**
```json
{
  "title": "My Note Title",
  "description": "Note content goes here"
}
```

**Response format:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "My Note Title",
    "description": "Note content goes here",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## 🛠 Tech Stack

- **Frontend:** React 18, Axios, CSS Modules (custom)
- **Backend:** Node.js, Express 4
- **Database:** MongoDB with Mongoose ODM
- **Fonts:** Playfair Display + DM Sans (Google Fonts)

---

## 📦 Using MongoDB Atlas (Cloud)

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Get your connection string
4. Update `.env`:
   ```env
   MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/notesapp
   ```
