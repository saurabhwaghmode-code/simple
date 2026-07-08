import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import { departmentColor } from '../utils/departments';

export default function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getStudent, deleteStudent } = useStudents();
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const student = getStudent(id);

  // Conditional rendering: student was deleted or the URL is wrong.
  if (!student) {
    return (
      <div className="empty-state">
        <h3>Student not found</h3>
        <p>Check the URL, or the record may have been removed.</p>
        <Link to="/students" className="btn btn-ghost" style={{ marginTop: 12, display: 'inline-block' }}>
          Back to student list
        </Link>
      </div>
    );
  }

  function handleDelete() {
    deleteStudent(student.id);
    navigate('/students');
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Student profile</p>
          <h1 className="page-title">{student.name}</h1>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to={`/students/${student.id}/edit`} className="btn btn-ghost">
            Edit
          </Link>
          <button className="btn btn-danger" onClick={() => setConfirmingDelete(true)}>
            Delete
          </button>
        </div>
      </div>

      {/* Conditional rendering: inline delete confirmation banner */}
      {confirmingDelete && (
        <div className="banner banner-error" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Delete {student.name}? This can't be undone.</span>
          <span style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-danger btn-sm" onClick={handleDelete}>
              Confirm delete
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => setConfirmingDelete(false)}>
              Cancel
            </button>
          </span>
        </div>
      )}

      <div className="detail-card">
        <div className="detail-top">
          <div>
            <span className="id-badge">{student.id}</span>
            <p className="detail-name">{student.name}</p>
          </div>
          <span className={`status-chip status-${student.status.replace(' ', '-')}`}>
            {student.status}
          </span>
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <div className="label">Email</div>
            <div className="value">{student.email}</div>
          </div>
          <div className="detail-item">
            <div className="label">Department</div>
            <div className="value">
              <span className="dept-stripe">
                <span
                  className="dept-dot"
                  style={{ background: departmentColor(student.department) }}
                />
                {student.department}
              </span>
            </div>
          </div>
          <div className="detail-item">
            <div className="label">Year</div>
            <div className="value">Year {student.year}</div>
          </div>
          <div className="detail-item">
            <div className="label">GPA</div>
            <div className="value">{student.gpa} / 10</div>
          </div>
        </div>
      </div>
    </div>
  );
}
