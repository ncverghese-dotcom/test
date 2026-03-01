import React from 'react';

const OPEN_ROLES = [
  {
    id: 1,
    title: 'Senior Software Engineer',
    department: 'Engineering',
    description: 'Join our engineering team to build scalable web applications using modern technologies.',
    location: 'Remote'
  },
  {
    id: 2,
    title: 'Product Manager',
    department: 'Product',
    description: 'Drive product strategy and work closely with engineering to deliver exceptional user experiences.',
    location: 'Remote'
  },
  {
    id: 3,
    title: 'UX Designer',
    department: 'Design',
    description: 'Create intuitive and beautiful user interfaces for our products.',
    location: 'Hybrid'
  },
  {
    id: 4,
    title: 'Data Analyst',
    department: 'Analytics',
    description: 'Analyze data and provide insights to drive business decisions.',
    location: 'Remote'
  },
  {
    id: 5,
    title: 'DevOps Engineer',
    department: 'Engineering',
    description: 'Build and maintain our cloud infrastructure and CI/CD pipelines.',
    location: 'Remote'
  },
  {
    id: 6,
    title: 'Technical Recruiter',
    department: 'HR',
    description: 'Help us find and attract top technical talent to join our growing team.',
    location: 'Remote'
  },
];

export default function Roles() {
  return (
    <div className="content">
      <h1 style={{ marginBottom: '0.5rem', fontSize: '2.5rem' }}>Open Roles</h1>
      <p style={{ color: '#64748b', marginBottom: '2rem' }}>
        Join our team and help us build amazing products. We're always looking for talented individuals.
      </p>

      <div className="roles-grid">
        {OPEN_ROLES.map((role) => (
          <div key={role.id} className="role-card">
            <h3>{role.title}</h3>
            <p>{role.description}</p>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="role-department">{role.department}</span>
              <span className="role-department">📍 {role.location}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '3rem', padding: '2rem', background: '#f1f5f9', borderRadius: '1rem', textAlign: 'center' }}>
        <h3 style={{ marginBottom: '1rem' }}>Don't see a role that fits?</h3>
        <p style={{ color: '#64748b' }}>
          We're always interested in hearing from exceptional people who want to join our team.
          Send your resume and a note about what you'd like to work on.
        </p>
      </div>
    </div>
  );
}