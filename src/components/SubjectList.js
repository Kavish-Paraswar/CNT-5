import React, { useState, useEffect } from 'react';
import { subjectService } from '../services/api';

const SubjectList = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    try {
      const response = await subjectService.getAllSubjects();
      setSubjects(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load subjects');
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center">Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Subjects</h2>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Subject Code</th>
              <th>Subject Name</th>
              <th>Credits</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map(subject => (
              <tr key={subject.id}>
                <td>{subject.subjectCode}</td>
                <td>{subject.subjectName}</td>
                <td>{subject.credits}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {subjects.length === 0 && (
        <div className="text-center mt-4">
          <p>No subjects found.</p>
        </div>
      )}
    </div>
  );
};

export default SubjectList;