import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import { DEPARTMENTS, departmentColor } from '../utils/departments';

export default function StudentList() {
  const { students } = useStudents();
  const navigate = useNavigate();

  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Debounce the search box so filtering doesn't run on every keystroke.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchInput.trim().toLowerCase()), 200);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const filtered = students.filter((s) => {
    const matchesSearch =
      debouncedSearch === '' ||
      s.name.toLowerCase().includes(debouncedSearch) ||
      s.id.toLowerCase().includes(debouncedSearch) ||
      s.email.toLowerCase().includes(debouncedSearch);
    const matchesDept = departmentFilter === 'All' || s.department === departmentFilter;
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    return matchesSearch && matchesDept && matchesStatus;
  });

  function handleRowClick(id) {
    navigate(`/students/${id}`);
  }

  function handleRowKeyDown(event, id) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      navigate(`/students/${id}`);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Directory</p>
          <h1 className="page-title">All Students</h1>
        </div>
        <Link to="/students/new" className="btn btn-primary">
          + Add Student
        </Link>
      </div>

      <div className="toolbar">
        <input
          className="search-input"
          type="text"
          placeholder="Search by name, ID, or email…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <select
          className="select-input"
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        >
          <option value="All">All departments</option>
          {DEPARTMENTS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        <select
          className="select-input"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All statuses</option>
          <option value="Active">Active</option>
          <option value="On Leave">On Leave</option>
          <option value="Graduated">Graduated</option>
        </select>
      </div>

      {/* Conditional rendering based on filter results */}
      {students.length === 0 ? (
        <div className="empty-state">
          <h3>No students yet</h3>
          <p>Click "Add Student" to create your first record.</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <h3>No matches</h3>
          <p>Try a different search term or clear the filters.</p>
        </div>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Year</th>
              <th>GPA</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((student) => (
              <tr
                key={student.id}
                tabIndex={0}
                onClick={() => handleRowClick(student.id)}
                onKeyDown={(e) => handleRowKeyDown(e, student.id)}
              >
                <td>
                  <span className="id-badge">{student.id}</span>
                </td>
                <td>{student.name}</td>
                <td>
                  <span className="dept-stripe">
                    <span
                      className="dept-dot"
                      style={{ background: departmentColor(student.department) }}
                    />
                    {student.department}
                  </span>
                </td>
                <td>Year {student.year}</td>
                <td>{student.gpa}</td>
                <td>
                  <span
                    className={`status-chip status-${student.status.replace(' ', '-')}`}
                  >
                    {student.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
