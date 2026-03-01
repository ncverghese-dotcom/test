import React, { useState, useEffect } from 'react';
import { useAuth, RequireAuth } from '../auth/AuthProvider';
import { getCandidates, updateCandidateStatus, type CandidateStatus, type Candidate } from '../types';

const STATUS_CONFIG: Record<CandidateStatus, { label: string; color: string }> = {
  'pending': { label: 'Pending', color: 'badge-pending' },
  'interested': { label: 'Interested', color: 'badge-interested' },
  'interview': { label: 'Interview', color: 'badge-interview' },
  'rejected': { label: 'Rejected', color: 'badge-rejected' },
};

export default function HiringManagerDashboard() {
  RequireAuth('hiring-manager');
  const { user } = useAuth();
  
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = () => {
    setCandidates(getCandidates());
  };

  const handleStatusChange = (candidateId: string, newStatus: CandidateStatus) => {
    updateCandidateStatus(candidateId, newStatus);
    loadCandidates();
  };

  const filteredCandidates = candidates.filter(c => 
    filterStatus === 'all' || c.status === filterStatus
  );

  const statusCounts = candidates.reduce((acc, c) => {
    acc[c.status] = (acc[c.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div>
      <div className="card-header">
        👋 Welcome, {user?.username}! Review and manage candidate applications here.
      </div>

      {/* Stats Overview */}
      <div style={{ marginBottom: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
        {Object.entries(STATUS_CONFIG).map(([status, config]) => (
          <div key={status} className="card" style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#667eea' }}>
              {statusCounts[status] || 0}
            </div>
            <div style={{ color: '#64748b', fontSize: '0.875rem' }}>{config.label}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ marginRight: '0.5rem', color: '#475569' }}>Filter by status:</label>
        <select
          className="form-select"
          style={{ width: '200px', display: 'inline-block' }}
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All Candidates</option>
          <option value="pending">Pending</option>
          <option value="interested">Interested</option>
          <option value="interview">Interview</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Candidate Table */}
      <div className="card">
        <h2 className="card-header">
          Candidate Applications ({filteredCandidates.length})
        </h2>
        
        {filteredCandidates.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <p>
              {filterStatus === 'all' 
                ? 'No candidates yet. Recruiters will add candidates here.'
                : `No candidates with status "${filterStatus}".`}
            </p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role Applied</th>
                  <th>Notes</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredCandidates.map((candidate) => (
                  <tr key={candidate.id}>
                    <td>
                      <strong>{candidate.name}</strong>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                        {new Date(candidate.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td>
                      <a href={`mailto:${candidate.email}`} style={{ color: '#667eea' }}>
                        {candidate.email}
                      </a>
                    </td>
                    <td>{candidate.roleApplied}</td>
                    <td style={{ maxWidth: '250px' }}>
                      <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
                        {candidate.notes || <em>No notes</em>}
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-${candidate.status}`}>
                        {STATUS_CONFIG[candidate.status].label}
                      </span>
                    </td>
                    <td>
                      <select
                        className="form-select"
                        value={candidate.status}
                        onChange={(e) => handleStatusChange(candidate.id, e.target.value as CandidateStatus)}
                      >
                        {Object.entries(STATUS_CONFIG).map(([status, config]) => (
                          <option key={status} value={status}>
                            {config.label}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}