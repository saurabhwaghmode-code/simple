import { NavLink } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';

const links = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/students', label: 'All Students' },
  { to: '/students/new', label: 'Add Student' },
];

export default function Sidebar() {
  const { isSaving } = useStudents();

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">Classroom</span>
        <span className="brand-tag">Student Management System</span>
      </div>

      <ul className="nav-list">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="sidebar-footer">
        <span className="save-pill">
          <span className={`save-dot ${isSaving ? '' : 'idle'}`} />
          {isSaving ? 'Saving…' : 'All changes saved'}
        </span>
      </div>
    </aside>
  );
}
