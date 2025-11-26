import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { resultService } from '../services/api';

const StudentReport = () => {
  const { studentId } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadReport();
  }, [studentId]);

  const loadReport = async () => {
    try {
      const response = await resultService.getStudentReport(studentId);
      setReport(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load student report');
      setLoading(false);
    }
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'S': return 'table-success';
      case 'A': return 'table-primary';
      case 'B': return 'table-info';
      case 'C': return 'table-warning';
      case 'D': return 'table-secondary';
      case 'F': return 'table-danger';
      default: return '';
    }
  };

  const printReport = () => {
    window.print();
  };

  if (loading) return <div className="text-center">Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!report) return <div className="alert alert-info">No report found</div>;

  const { student, results, cgpa } = report;

  return (
    <div className="student-report">
      <div className="d-flex justify-content-between align-items-center mb-4 no-print">
        <h2>Student Result Report</h2>
        <button onClick={printReport} className="btn btn-secondary">
          Print Report
        </button>
      </div>

      {/* Student Information */}
      <div className="card mb-4">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Student Information</h4>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-6">
              <p><strong>Registration Number:</strong> {student.registrationNumber}</p>
              <p><strong>Name:</strong> {student.name}</p>
            </div>
            <div className="col-md-6">
              <p><strong>Branch:</strong> {student.branch}</p>
              <p><strong>Semester:</strong> {student.semester}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="card mb-4">
        <div className="card-header bg-info text-white">
          <h4 className="mb-0">Semester Results</h4>
        </div>
        <div className="card-body">
          {results.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-bordered">
                <thead className="table-dark">
                  <tr>
                    <th>Subject Code</th>
                    <th>Subject Name</th>
                    <th>Credits</th>
                    <th>MSE (30%)</th>
                    <th>ESE (70%)</th>
                    <th>Total</th>
                    <th>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map(result => (
                    <tr key={result.id} className={getGradeColor(result.grade)}>
                      <td>{result.subject?.subjectCode || 'N/A'}</td>
                      <td>{result.subject?.subjectName || 'N/A'}</td>
                      <td>{result.subject?.credits || 'N/A'}</td>
                      <td>{result.mseMarks}</td>
                      <td>{result.eseMarks}</td>
                      <td>{result.totalMarks?.toFixed(2) || 'N/A'}</td>
                      <td>
                        <span className="fw-bold">
                          {result.grade || 'N/A'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-center">No results available for this student.</p>
          )}
        </div>
      </div>

      {/* Summary */}
      <div className="card mb-4">
        <div className="card-header bg-success text-white">
          <h4 className="mb-0">Summary</h4>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-4">
              <div className="text-center">
                <h5>Total Subjects</h5>
                <h3 className="text-primary">{results.length}</h3>
              </div>
            </div>
            <div className="col-md-4">
              <div className="text-center">
                <h5>CGPA</h5>
                <h3 className={`${cgpa >= 8.0 ? 'text-success' : cgpa >= 6.0 ? 'text-warning' : 'text-danger'}`}>
                  {cgpa ? cgpa.toFixed(2) : 'N/A'}
                </h3>
              </div>
            </div>
            <div className="col-md-4">
              <div className="text-center">
                <h5>Status</h5>
                <h3 className={`${cgpa >= 5.0 ? 'text-success' : 'text-danger'}`}>
                  {cgpa >= 5.0 ? 'PASS' : 'FAIL'}
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grade Legend */}
      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Grade Legend</h5>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-2">
              <span className="badge bg-success">S</span> ≥ 90%
            </div>
            <div className="col-md-2">
              <span className="badge bg-primary">A</span> 80-89%
            </div>
            <div className="col-md-2">
              <span className="badge bg-info">B</span> 70-79%
            </div>
            <div className="col-md-2">
              <span className="badge bg-warning">C</span> 60-69%
            </div>
            <div className="col-md-2">
              <span className="badge bg-secondary">D</span> 50-59%
            </div>
            <div className="col-md-2">
              <span className="badge bg-danger">F</span> &lt; 50%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentReport;