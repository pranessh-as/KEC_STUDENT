import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import StudentTable from './components/StudentTable';
import StudentFormModal from './components/StudentFormModal';
import StudentViewModal from './components/StudentViewModal';
import { Users, GraduationCap, Clock, AlertTriangle, CheckCircle, X, ShieldAlert } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/students';

function App() {
  const [activeTab, setActiveTab] = useState('students');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState('add'); // 'add' or 'edit'
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  
  // Toast notifications
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Fetch students from backend
  const fetchStudents = async (query = '') => {
    setLoading(true);
    try {
      const url = query ? `${API_BASE_URL}?search=${encodeURIComponent(query)}` : API_BASE_URL;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch students');
      }
      const data = await response.json();
      setStudents(data);
    } catch (err) {
      console.error(err);
      showToast('Could not load student list. Is backend running?', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Debounced search trigger
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchStudents(searchTerm);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  // Handle Create or Update Student
  const handleFormSubmit = async (formData) => {
    const method = formMode === 'add' ? 'POST' : 'PUT';
    const url = formMode === 'add' ? API_BASE_URL : `${API_BASE_URL}/${selectedStudent._id}`;

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Error saving student');
    }

    showToast(
      formMode === 'add' ? 'Student registered successfully!' : 'Student updated successfully!',
      'success'
    );
    fetchStudents(searchTerm);
  };

  // Handle Delete Student
  const handleDeleteConfirm = async () => {
    if (!selectedStudent) return;
    try {
      const response = await fetch(`${API_BASE_URL}/${selectedStudent._id}`, {
        method: 'DELETE',
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error deleting student');
      }

      showToast('Student record deleted.', 'success');
      setIsDeleteOpen(false);
      setSelectedStudent(null);
      fetchStudents(searchTerm);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  // Calculations for Dashboard
  const totalStudentsCount = students.length;
  const averageAge = students.length
    ? Math.round(students.reduce((sum, s) => sum + (s.age || 0), 0) / students.length)
    : 0;
  const recentAdditions = students.filter(s => {
    const createdDate = new Date(s.createdAt);
    const today = new Date();
    const diffTime = Math.abs(today - createdDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7;
  }).length;

  return (
    <>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="main-content">
        {activeTab === 'dashboard' ? (
          <div className="dashboard-view">
            <div className="dashboard-header">
              <h2 className="dashboard-title">System Dashboard</h2>
            </div>
            
            <div className="dashboard-stats-grid">
              <div className="stat-card">
                <div className="stat-icon-wrapper blue">
                  <Users size={28} />
                </div>
                <div className="stat-details">
                  <h4>Total Students</h4>
                  <p>{totalStudentsCount}</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon-wrapper green">
                  <GraduationCap size={28} />
                </div>
                <div className="stat-details">
                  <h4>Average Age</h4>
                  <p>{averageAge} yrs</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon-wrapper red">
                  <Clock size={28} />
                </div>
                <div className="stat-details">
                  <h4>New This Week</h4>
                  <p>{recentAdditions}</p>
                </div>
              </div>
            </div>

            {/* Quick table view on dashboard */}
            <StudentTable
              students={students.slice(0, 5)}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              onAddClick={() => {
                setFormMode('add');
                setIsFormOpen(true);
              }}
              onViewClick={(student) => {
                setSelectedStudent(student);
                setIsViewOpen(true);
              }}
              onEditClick={(student) => {
                setSelectedStudent(student);
                setFormMode('edit');
                setIsFormOpen(true);
              }}
              onDeleteClick={(student) => {
                setSelectedStudent(student);
                setIsDeleteOpen(true);
              }}
              loading={loading}
            />
          </div>
        ) : (
          <StudentTable
            students={students}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            onAddClick={() => {
              setFormMode('add');
              setIsFormOpen(true);
            }}
            onViewClick={(student) => {
              setSelectedStudent(student);
              setIsViewOpen(true);
            }}
            onEditClick={(student) => {
              setSelectedStudent(student);
              setFormMode('edit');
              setIsFormOpen(true);
            }}
            onDeleteClick={(student) => {
              setSelectedStudent(student);
              setIsDeleteOpen(true);
            }}
            loading={loading}
          />
        )}
      </main>

      {/* Add / Edit Modal */}
      <StudentFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedStudent(null);
        }}
        onSubmit={handleFormSubmit}
        student={selectedStudent}
        mode={formMode}
      />

      {/* View Profile Modal */}
      <StudentViewModal
        isOpen={isViewOpen}
        onClose={() => {
          setIsViewOpen(false);
          setSelectedStudent(null);
        }}
        student={selectedStudent}
      />

      {/* Delete Confirmation Modal */}
      {isDeleteOpen && (
        <div className="modal-overlay">
          <div className="modal-content view-modal animate-slide-down">
            <div className="modal-header">
              <h3 className="modal-title text-danger">Delete Student Record</h3>
              <button className="modal-close-btn" onClick={() => setIsDeleteOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="confirm-body">
              <div className="confirm-icon-wrapper">
                <ShieldAlert size={32} />
              </div>
              <h4 className="confirm-title">Are you absolutely sure?</h4>
              <p className="confirm-text">
                This will permanently delete the student profile for{' '}
                <span className="highlight">
                  {selectedStudent ? selectedStudent.name : 'this student'}
                </span>
                . This action cannot be undone.
              </p>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setIsDeleteOpen(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" style={{ backgroundColor: 'var(--danger)' }} onClick={handleDeleteConfirm}>
                Delete Record
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification Container */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            {toast.type === 'success' ? (
              <CheckCircle size={18} style={{ color: 'var(--success)' }} />
            ) : (
              <AlertTriangle size={18} style={{ color: 'var(--danger)' }} />
            )}
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
