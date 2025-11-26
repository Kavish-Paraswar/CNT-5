import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import SubjectList from './components/SubjectList';
import ResultForm from './components/ResultForm';
import ResultList from './components/ResultList';
import StudentReport from './components/StudentReport';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
          <div className="container">
            <NavLink className="navbar-brand" to="/">
              Results All
            </NavLink>
            <div className="navbar-nav">
              <NavLink className="nav-link" to="/students">Students</NavLink>
              <NavLink className="nav-link" to="/subjects">Subject</NavLink>
              <NavLink className="nav-link" to="/results">Results</NavLink>
              <NavLink className="nav-link" to="/add-result">Add</NavLink>
            </div>
          </div>
        </nav>

        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/add-student" element={<StudentForm />} />
            <Route path="/edit-student/:id" element={<StudentForm />} />
            <Route path="/subjects" element={<SubjectList />} />
            <Route path="/results" element={<ResultList />} />
            <Route path="/add-result" element={<ResultForm />} />
            <Route path="/edit-result/:id" element={<ResultForm />} />
            <Route path="/report/:studentId" element={<StudentReport />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

const HomePage = () => {
  return (
    <div className="homepage-container">
      <div className="jumbotron bg-dark-theme p-5 rounded">
        <h1 className="display-4 text-center mb-4">Results Midsem + Endsem</h1>
        <hr className="my-4" />

        <div className="options-container mt-5">
          <div className="option-card">
            <h4>Students</h4>
            <p>Manage information</p>
            <NavLink to="/students" className="btn btn-light">
              View Students
            </NavLink>
          </div>

          <div className="option-card">
            <h4>Subjects</h4>
            <NavLink to="/subjects" className="btn btn-light">
              View Subjects
            </NavLink>
          </div>

          <div className="option-card">
            <h4>Results</h4>
            <NavLink to="/results" className="btn btn-light">
              View Results
            </NavLink>
          </div>

          <div className="option-card">
            <h4>Add Result</h4>
            <NavLink to="/add-result" className="btn btn-light">
              Add Result
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};


export default App;
