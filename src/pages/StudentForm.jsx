import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import { DEPARTMENTS, STATUSES } from '../utils/departments';

const emptyForm = {
  name: '',
  email: '',
  department: DEPARTMENTS[0],
  year: 1,
  gpa: '',
  status: 'Active',
};

export default function StudentForm() {
  const { id } = useParams(); // present only in edit mode
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const { getStudent, addStudent, updateStudent } = useStudents();

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [notFound, setNotFound] = useState(false);

  // Load existing student data when editing.
  useEffect(() => {
    if (!isEditMode) {
      setForm(emptyForm);
      return;
    }
    const existing = getStudent(id);
    if (existing) {
      setForm({
        name: existing.name,
        email: existing.email,
        department: existing.department,
        year: existing.year,
        gpa: existing.gpa,
        status: existing.status,
      });
      setNotFound(false);
    } else {
      setNotFound(true);
    }
  }, [id, isEditMode, getStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function validate() {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    const gpaNum = Number(form.gpa);
    if (form.gpa === '' || Number.isNaN(gpaNum) || gpaNum < 0 || gpaNum > 10) {
      nextErrors.gpa = 'GPA must be a number between 0 and 10.';
    }
    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const payload = {
      ...form,
      year: Number(form.year),
      gpa: Number(form.gpa),
    };

    if (isEditMode) {
      updateStudent(id, payload);
      navigate(`/students/${id}`);
    } else {
      const newId = addStudent(payload);
      navigate(`/students/${newId}`);
    }
  }

  // Conditional rendering: editing a student that no longer exists.
  if (isEditMode && notFound) {
    return (
      <div className="empty-state">
        <h3>Student not found</h3>
        <p>This record may have been deleted.</p>
        <Link to="/students" className="btn btn-ghost" style={{ marginTop: 12, display: 'inline-block' }}>
          Back to student list
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <p className="page-eyebrow">{isEditMode ? 'Update record' : 'New record'}</p>
          <h1 className="page-title">{isEditMode ? 'Edit Student' : 'Add Student'}</h1>
        </div>
      </div>

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field full">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Priya Nair"
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-field full">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="student@example.com"
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              name="department"
              value={form.department}
              onChange={handleChange}
            >
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="year">Year</label>
            <select id="year" name="year" value={form.year} onChange={handleChange}>
              {[1, 2, 3, 4].map((y) => (
                <option key={y} value={y}>
                  Year {y}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="gpa">GPA (0–10)</label>
            <input
              id="gpa"
              name="gpa"
              type="number"
              step="0.1"
              min="0"
              max="10"
              value={form.gpa}
              onChange={handleChange}
              placeholder="8.5"
            />
            {errors.gpa && <span className="field-error">{errors.gpa}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" value={form.status} onChange={handleChange}>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditMode ? 'Save changes' : 'Add student'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
