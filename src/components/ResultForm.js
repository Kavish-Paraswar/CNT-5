import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { resultService, studentService, subjectService } from '../services/api';

const ResultForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [result, setResult] = useState({
    studentId: '',
    subjectId: '',
    mseMarks: '',
    eseMarks: ''
  });
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
    if (isEdit) {
      loadResult();
    }
  }, [id, isEdit]);

  const loadData = async () => {
    try {
      const [studentsResponse, subjectsResponse] = await Promise.all([
        studentService.getAllStudents(),
        subjectService.getAllSubjects()
      ]);
      setStudents(studentsResponse.data);
      setSubjects(subjectsResponse.data);
    } catch (err) {
      setError('Failed to load data');
    }
  };

  const loadResult = async () => {
    try {
      setLoading(true);
      const response = await resultService.getResultById(id);
      setResult(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load result');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setResult(prev => ({
      ...prev,
      [name]: ['studentId', 'subjectId'].includes(name) ? 
        (value ? parseInt(value) : '') : 
        (value ? parseFloat(value) : '')
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (result.mseMarks < 0 || result.mseMarks > 100) {
      setError('MSE marks must be between 0 and 100');
      return;
    }
    if (result.eseMarks < 0 || result.eseMarks > 100) {
      setError('ESE marks must be between 0 and 100');
      return;
    }

    try {
      setLoading(true);
      if (isEdit) {
        await resultService.updateResult(id, result);
      } else {
        await resultService.createResult(result);
      }
      navigate('/results');
    } catch (err) {
      setError('Failed to save result');
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    if (result.mseMarks && result.eseMarks) {
      return (result.mseMarks * 0.3 + result.eseMarks * 0.7).toFixed(2);
    }
    return '';
  };

  const calculateGrade = (total) => {
    if (total >= 90) return 'S';
    if (total >= 80) return 'A';
    if (total >= 70) return 'B';
    if (total >= 60) return 'C';
    if (total >= 50) return 'D';
    return 'F';
  };

  if (loading) return <div className="text-center">Loading...</div>;

  const totalMarks = calculateTotal();

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card">
          <div className="card-header">
            <h3>{isEdit ? 'Edit Result' : 'Add New Result'}</h3>
          </div>
          <div className="card-body">
            {error && <div className="alert alert-danger">{error}</div>}
            
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="studentId" className="form-label">
                    Student
                  </label>
                  <select
                    className="form-control"
                    id="studentId"
                    name="studentId"
                    value={result.studentId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Student</option>
                    {students.map(student => (
                      <option key={student.id} value={student.id}>
                        {student.registrationNumber} - {student.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="subjectId" className="form-label">
                    Subject
                  </label>
                  <select
                    className="form-control"
                    id="subjectId"
                    name="subjectId"
                    value={result.subjectId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Subject</option>
                    {subjects.map(subject => (
                      <option key={subject.id} value={subject.id}>
                        {subject.subjectCode} - {subject.subjectName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="mseMarks" className="form-label">
                    MSE Marks (30%)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="100"
                    className="form-control"
                    id="mseMarks"
                    name="mseMarks"
                    value={result.mseMarks}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="eseMarks" className="form-label">
                    ESE Marks (70%)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="100"
                    className="form-control"
                    id="eseMarks"
                    name="eseMarks"
                    value={result.eseMarks}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {totalMarks && (
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Total Marks</label>
                    <input
                      type="text"
                      className="form-control"
                      value={totalMarks}
                      readOnly
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Grade</label>
                    <input
                      type="text"
                      className="form-control"
                      value={calculateGrade(parseFloat(totalMarks))}
                      readOnly
                    />
                  </div>
                </div>
              )}

              <div className="d-flex gap-2">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Saving...' : (isEdit ? 'Update' : 'Save')}
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => navigate('/results')}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultForm;