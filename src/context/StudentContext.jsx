import { createContext, useContext, useState, useEffect } from 'react';

const StudentContext = createContext(null);

const STORAGE_KEY = 'sms.students';

const seedStudents = [
  {
    id: 'STU-1001',
    name: 'Ananya Rao',
    email: 'ananya.rao@example.com',
    department: 'Computer Science',
    year: 2,
    gpa: 8.7,
    status: 'Active',
  },
  {
    id: 'STU-1002',
    name: 'Kabir Mehta',
    email: 'kabir.mehta@example.com',
    department: 'Mechanical',
    year: 3,
    gpa: 7.4,
    status: 'Active',
  },
  {
    id: 'STU-1003',
    name: 'Sara Thomas',
    email: 'sara.thomas@example.com',
    department: 'Electronics',
    year: 1,
    gpa: 9.1,
    status: 'On Leave',
  },
];

function loadInitialStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.warn('Could not read saved students, using defaults.', err);
  }
  return seedStudents;
}

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(loadInitialStudents);
  const [isSaving, setIsSaving] = useState(false);

  // Persist to localStorage whenever the student list changes.
  useEffect(() => {
    setIsSaving(true);
    const handle = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
      } catch (err) {
        console.error('Failed to save students', err);
      } finally {
        setIsSaving(false);
      }
    }, 250);

    return () => clearTimeout(handle);
  }, [students]);

  function addStudent(student) {
    const nextNumber =
      students.reduce((max, s) => {
        const num = parseInt(s.id.replace('STU-', ''), 10);
        return Number.isNaN(num) ? max : Math.max(max, num);
      }, 1000) + 1;

    const newStudent = {
      ...student,
      id: `STU-${nextNumber}`,
    };
    setStudents((prev) => [...prev, newStudent]);
    return newStudent.id;
  }

  function updateStudent(id, updates) {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
  }

  function deleteStudent(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  function getStudent(id) {
    return students.find((s) => s.id === id) || null;
  }

  const value = {
    students,
    isSaving,
    addStudent,
    updateStudent,
    deleteStudent,
    getStudent,
  };

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const ctx = useContext(StudentContext);
  if (!ctx) {
    throw new Error('useStudents must be used within a StudentProvider');
  }
  return ctx;
}
