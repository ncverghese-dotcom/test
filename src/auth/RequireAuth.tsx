import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { hasRole, getUser } from './auth';

export function RequireAuth(requiredRole?: 'recruiter' | 'hiring-manager') {
  return function RequireAuthWrapper<P extends object>(Component: React.ComponentType<P>) {
    return function AuthenticatedComponent(props: P) {
      const navigate = useNavigate();
      const user = getUser();

      useEffect(() => {
        if (!user) {
          navigate('/login');
          return;
        }

        if (requiredRole && !hasRole(requiredRole)) {
          // If user doesn't have the required role, redirect to their appropriate dashboard
          navigate(user.role === 'recruiter' ? '/recruiter-dashboard' : '/manager-dashboard');
        }
      }, [user, navigate]);

      if (!user) {
        return null; // Will redirect
      }

      if (requiredRole && !hasRole(requiredRole)) {
        return null; // Will redirect
      }

      return <Component {...props} />;
    };
  };
}