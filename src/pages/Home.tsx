import React from 'react';
import { useAuth } from '../auth/AuthProvider';
import { Link } from 'react-router-dom';

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      <div className="hero">
        <h1>Find Your Next Team Member</h1>
        <p>
          Streamline your recruiting process with our modern hiring platform. 
          Connect talented candidates with the right opportunities.
        </p>
        {user ? (
          <div style={{ marginTop: '2rem' }}>
            <Link
              to={user.role === 'recruiter' ? '/recruiter-dashboard' : '/manager-dashboard'}
              className="btn-primary"
              style={{ 
                display: 'inline-block', 
                textDecoration: 'none',
                padding: '1rem 2rem',
                fontSize: '1.125rem'
              }}
            >
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <div style={{ marginTop: '2rem' }}>
            <Link 
              to="/login" 
              className="btn-primary" 
              style={{ 
                display: 'inline-block', 
                textDecoration: 'none',
                padding: '1rem 2rem',
                fontSize: '1.125rem'
              }}
            >
              Login to Get Started
            </Link>
          </div>
        )}
      </div>

      <div className="content">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem' }}>
          Why Use Our Platform?
        </h2>
        
        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Easy Candidate Management</h3>
            <p>Recruiters can quickly add and track candidates with all relevant information.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Streamlined Review</h3>
            <p>Hiring managers can review applications and update status with a single click.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Real-Time Updates</h3>
            <p>Both recruiters and managers see status changes instantly through shared local storage.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>Role-Based Access</h3>
            <p>Separate interfaces for recruiters and hiring managers ensure proper access controls.</p>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '4rem', padding: '3rem', background: '#f1f5f9', borderRadius: '1rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Ready to Simplify Your Hiring?</h2>
          <p style={{ color: '#64748b', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Join our platform and experience a more efficient recruitment process.
          </p>
          {!user && (
            <Link 
              to="/login" 
              className="btn-primary" 
              style={{ display: 'inline-block', textDecoration: 'none' }}
            >
              Get Started Today
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}