# Classroom — Student Management System

A small React app for managing student records: add, view, search, filter, edit, and delete students. Data is kept in memory and mirrored to `localStorage`, so it survives a page refresh.

## Setup

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Where each concept lives

| Concept | Where |
|---|---|
| `useState` | Form inputs (`StudentForm.jsx`), search/filter state (`StudentList.jsx`), delete confirmation toggle (`StudentDetail.jsx`) |
| `useEffect` | Persisting students to `localStorage` on change (`StudentContext.jsx`), debounced search (`StudentList.jsx`), loading a student into the edit form (`StudentForm.jsx`) |
| Event handling | `onChange`, `onSubmit`, `onClick`, `onKeyDown` throughout the form and table rows |
| Conditional rendering | Empty states, "not found" states, delete-confirmation banner, edit vs. add mode in `StudentForm.jsx` |
| `useContext` | `StudentContext.jsx` holds the student list and CRUD functions, consumed via the `useStudents()` hook in every page |
| Routing | `react-router-dom` in `App.jsx` — `/`, `/students`, `/students/new`, `/students/:id`, `/students/:id/edit`, plus a catch-all 404 |

## Project structure

```
src/
  context/StudentContext.jsx   # global student state + persistence
  components/Sidebar.jsx       # left nav, uses NavLink for active-route styling
  pages/
    Dashboard.jsx               # stats + recently added
    StudentList.jsx             # searchable, filterable table
    StudentForm.jsx             # shared add/edit form with validation
    StudentDetail.jsx           # profile view + delete flow
    NotFound.jsx                # 404 route
  utils/departments.js          # department list + color coding
  styles/app.css                # design system
```

## Notes

- Student IDs are generated automatically (`STU-1004`, `STU-1005`, …).
- Form validation checks for a non-empty name, a valid email shape, and a GPA between 0 and 10.
- This uses `localStorage` for persistence, which only works when the app runs in a real browser (not inside sandboxed preview iframes).
