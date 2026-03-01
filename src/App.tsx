import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/AuthProvider';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import Login from './pages/Login';
import Roles from './pages/Roles';
import RecruiterDashboard from './pages/RecruiterDashboard';
import HiringManagerDashboard from './pages/HiringManagerDashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <NavBar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/roles" element={<Roles />} />
            <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
            <Route path="/manager-dashboard" element={<HiringManagerDashboard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <footer className="footer">
            <p>© 2024 Recruiting Portal. Built for efficient hiring.</p>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;