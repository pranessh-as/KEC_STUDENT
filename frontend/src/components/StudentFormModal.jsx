import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';

const StudentFormModal = ({ isOpen, onClose, onSubmit, student, mode }) => {
  const [formData, setFormData] = useState({
    studentId: '',
    name: '',
    age: '',
    email: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (mode === 'edit' && student) {
        setFormData({
          studentId: student.studentId || '',
          name: student.name || '',
          age: student.age || '',
          email: student.email || ''
        });
      } else {
        setFormData({
          studentId: '',
          name: '',
          age: '',
          email: ''
        });
      }
      setError('');
    }
  }, [isOpen, student, mode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'age' ? (value === '' ? '' : parseInt(value)) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!formData.studentId.trim()) return setError('Student ID is required');
    if (!formData.name.trim()) return setError('Name is required');
    if (formData.age === '' || formData.age < 0) return setError('Please enter a valid age');
    if (!formData.email.trim()) return setError('Email is required');
    
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(formData.email)) {
      return setError('Please enter a valid email address');
    }

    setLoading(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content animate-slide-down">
        <div className="modal-header">
          <h3 className="modal-title">
            {mode === 'edit' ? 'Edit Student Details' : 'Add New Student'}
          </h3>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && (
              <div className="error-alert">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="studentId">Student ID</label>
              <input
                type="text"
                id="studentId"
                name="studentId"
                className="form-control"
                placeholder="e.g. 123"
                value={formData.studentId}
                onChange={handleChange}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                placeholder="e.g. Jane Doe"
                value={formData.name}
                onChange={handleChange}
                disabled={loading}
              />
            </div>

            <div className="form-row">
              <div className="form-group flex-1">
                <label htmlFor="age">Age</label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  className="form-control"
                  placeholder="e.g. 21"
                  value={formData.age}
                  onChange={handleChange}
                  disabled={loading}
                  min="0"
                />
              </div>

              <div className="form-group flex-2">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  placeholder="e.g. jane@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary btn-icon-text" disabled={loading}>
              <Save size={16} />
              <span>{loading ? 'Saving...' : 'Save Student'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentFormModal;
