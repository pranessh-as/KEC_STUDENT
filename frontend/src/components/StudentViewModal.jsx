import React from 'react';
import { X, Calendar, Mail, User, ShieldAlert } from 'lucide-react';

const StudentViewModal = ({ isOpen, onClose, student }) => {
  if (!isOpen || !student) return null;

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content view-modal animate-slide-down">
        <div className="modal-header">
          <h3 className="modal-title">Student Profile</h3>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body view-body">
          <div className="avatar-badge-container">
            <div className="avatar-circle">
              {student.name.charAt(0).toUpperCase()}
            </div>
            <div className="avatar-info">
              <h4>{student.name}</h4>
              <p>ID: {student.studentId}</p>
            </div>
          </div>

          <div className="info-grid">
            <div className="info-card">
              <div className="info-label">
                <User size={16} />
                <span>Age</span>
              </div>
              <div className="info-value">{student.age} years old</div>
            </div>

            <div className="info-card">
              <div className="info-label">
                <Mail size={16} />
                <span>Email Address</span>
              </div>
              <div className="info-value">{student.email}</div>
            </div>

            <div className="info-card full-width">
              <div className="info-label">
                <Calendar size={16} />
                <span>Registration Date</span>
              </div>
              <div className="info-value">{formatDate(student.createdAt)}</div>
            </div>

            <div className="info-card full-width">
              <div className="info-label">
                <Calendar size={16} />
                <span>Last Updated</span>
              </div>
              <div className="info-value">{formatDate(student.updatedAt)}</div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentViewModal;
