import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studentService } from '../services/api';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const response = await studentService.getAllStudents();
      setStudents(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load students');
      setLoading(false);
    }
  };

  const deleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentService.deleteStudent(id);
        setStudents(students.filter(student => student.id !== id));
      } catch (err) {
        setError('Failed to delete student');
      }
    }
  };

  if (loading) return <div className="text-center">Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Students</h2>
        <Link to="/add-student" className="btn btn-primary">Add Student</Link>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Registration Number</th>
              <th>Name</th>
              <th>Branch</th>
              <th>Semester</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id}>
                <td>{student.registrationNumber}</td>
                <td>{student.name}</td>
                <td>{student.branch}</td>
                <td>{student.semester}</td>
                <td>
                  <Link 
                    to={`/report/${student.id}`} 
                    className="btn btn-sm btn-info me-2"
                  >
                    View Report
                  </Link>
                  <Link 
                    to={`/edit-student/${student.id}`} 
                    className="btn btn-sm btn-warning me-2"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => deleteStudent(student.id)}
                    className="btn btn-sm btn-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {students.length === 0 && (
        <div className="text-center mt-4">
          <p>No students found.</p>
          <Link to="/add-student" className="btn btn-primary">Add First Student</Link>
        </div>
      )}
    </div>
  );
};

export default StudentList;