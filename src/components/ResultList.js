import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { resultService } from '../services/api';

const ResultList = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    try {
      const response = await resultService.getAllResults();
      setResults(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load results');
      setLoading(false);
    }
  };

  const deleteResult = async (id) => {
    if (window.confirm('Are you sure you want to delete this result?')) {
      try {
        await resultService.deleteResult(id);
        setResults(results.filter(result => result.id !== id));
      } catch (err) {
        setError('Failed to delete result');
      }
    }
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'S': return 'text-success';
      case 'A': return 'text-primary';
      case 'B': return 'text-info';
      case 'C': return 'text-warning';
      case 'D': return 'text-secondary';
      case 'F': return 'text-danger';
      default: return '';
    }
  };

  if (loading) return <div className="text-center">Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Results</h2>
        <Link to="/add-result" className="btn btn-primary">Add Result</Link>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Student</th>
              <th>Subject</th>
              <th>MSE (30%)</th>
              <th>ESE (70%)</th>
              <th>Total</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {results.map(result => (
              <tr key={result.id}>
                <td>
                  {result.student ? 
                    `${result.student.registrationNumber} - ${result.student.name}` : 
                    `Student ID: ${result.studentId}`
                  }
                </td>
                <td>
                  {result.subject ? 
                    `${result.subject.subjectCode} - ${result.subject.subjectName}` : 
                    `Subject ID: ${result.subjectId}`
                  }
                </td>
                <td>{result.mseMarks}</td>
                <td>{result.eseMarks}</td>
                <td>{result.totalMarks?.toFixed(2) || 'N/A'}</td>
                <td>
                  <span className={`fw-bold ${getGradeColor(result.grade)}`}>
                    {result.grade || 'N/A'}
                  </span>
                </td>
                <td>
                  <Link 
                    to={`/edit-result/${result.id}`} 
                    className="btn btn-sm btn-warning me-2"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => deleteResult(result.id)}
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

      {results.length === 0 && (
        <div className="text-center mt-4">
          <p>No results found.</p>
          <Link to="/add-result" className="btn btn-primary">Add First Result</Link>
        </div>
      )}
    </div>
  );
};

export default ResultList;