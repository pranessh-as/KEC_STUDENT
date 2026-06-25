import React from 'react';
import { Search, UserPlus, Eye, Edit, Trash2, Loader2 } from 'lucide-react';

const StudentTable = ({
  students,
  searchTerm,
  setSearchTerm,
  onAddClick,
  onViewClick,
  onEditClick,
  onDeleteClick,
  loading
}) => {
  return (
    <div className="table-card">
      <div className="table-header-row">
        <h2 className="table-title">Student List</h2>
        <button className="btn btn-primary btn-add-student" onClick={onAddClick}>
          <UserPlus size={18} />
          <span>Add Student</span>
        </button>
      </div>

      <div className="search-bar-container">
        <div className="search-input-wrapper">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, student ID, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="table-responsive">
        {loading ? (
          <div className="table-loader-container">
            <Loader2 className="animate-spin text-primary" size={40} />
            <p>Loading students...</p>
          </div>
        ) : students.length === 0 ? (
          <div className="table-empty-container">
            <p>No students found. Add a student to get started!</p>
          </div>
        ) : (
          <table className="student-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Email</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td className="font-mono text-semibold">{student.studentId}</td>
                  <td>{student.name}</td>
                  <td>{student.age}</td>
                  <td className="text-secondary">{student.email}</td>
                  <td>
                    <div className="actions-cell">
                      <button
                        className="btn-action btn-view"
                        onClick={() => onViewClick(student)}
                        title="View Details"
                      >
                        <Eye size={14} />
                        <span>View</span>
                      </button>
                      <button
                        className="btn-action btn-edit"
                        onClick={() => onEditClick(student)}
                        title="Edit Student"
                      >
                        <Edit size={14} />
                        <span>Edit</span>
                      </button>
                      <button
                        className="btn-action btn-delete"
                        onClick={() => onDeleteClick(student)}
                        title="Delete Student"
                      >
                        <Trash2 size={14} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {!loading && students.length > 0 && (
        <div className="table-footer">
          Showing {students.length} student{students.length === 1 ? '' : 's'}
        </div>
      )}
    </div>
  );
};

export default StudentTable;
