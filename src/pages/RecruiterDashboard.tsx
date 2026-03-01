import React, { useState, useEffect } from 'react';
import { useAuth, RequireAuth } from '../auth/AuthProvider';
import { getCandidates, addCandidate, deleteCandidate, type Candidate } from '../types';

export default function RecruiterDashboard() {
  RequireAuth('recruiter');
  const { user } = useAuth();
  
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    roleApplied: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = () => {
    setCandidates(getCandidates());
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.roleApplied.trim()) {
      newErrors.roleApplied = 'Role applied for is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    addCandidate({
      name: formData.name.trim(),
      email: formData.email.trim(),
      roleApplied: formData.roleApplied.trim(),
      notes: formData.notes.trim(),
      status: 'pending',
    });

    setFormData({ name: '', email: '', roleApplied: '', notes: '' });
    setErrors({});
    loadCandidates();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this candidate?')) {
      deleteCandidate(id);
      loadCandidates();
    }
  };

  return (
    <div>
      <div className="card-header">
        👋 Welcome, {user?.username}! Add and manage candidates here.
      </div>
      
      <div className="dashboard-grid">
        {/* Candidate Form */}
        <div className="card">
          <h2 className="card-header">Add New Candidate</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                className="form-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
              />
              {errors.name && <div className="form-error">{errors.name}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                className="form-input"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com"
              />
              {errors.email && <div className="form-error">{errors.email}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Role Applied For *</label>
              <input
                type="text"
                className="form-input"
                value={formData.roleApplied}
                onChange={(e) => setFormData({ ...formData, roleApplied: e.target.value })}
                placeholder="Software Engineer"
              />
              {errors.roleApplied && <div className="form-error">{errors.roleApplied}</div>}
            </div>

            <div className="form-group">
              <label className="form-label">Notes</label>
              <textarea
                className="form-input"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Additional information about the candidate..."
              />
            </div>

            <button type="submit" className="btn-primary">
              Add Candidate
            </button>
          </form>
        </div>

        {/* Candidate List */}
        <div className="card">
          <h2 className="card-header">
            Candidates ({candidates.length})
          </h2>
          
          {candidates.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <p>No candidates yet. Add your first candidate using the form!</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {candidates.map((candidate) => (
                    <tr key={candidate.id}>
                      <td>{candidate.name}</td>
                      <td>{candidate.email}</td>
                      <td>{candidate.roleApplied}</td>
                      <td>
                        <span className={`badge badge-${candidate.status}`}>
                          {candidate.status.charAt(0).toUpperCase() + candidate.status.slice(1)}
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() => handleDelete(candidate.id)}
                          style={{
                            padding: '0.25rem 0.5rem',
                            backgroundColor: '#fee2e2',
                            color: '#991b1b',
                            border: 'none',
                            borderRadius: '0.25rem',
                            cursor: 'pointer',
                            fontSize: '0.75rem',
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}