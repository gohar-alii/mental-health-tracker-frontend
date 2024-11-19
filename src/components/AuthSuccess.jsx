import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { handleGoogleCallback } from '../services/auth';

const AuthSuccess = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const authenticateUser = async () => {
      try {
        // 1. Extract token from URL
        const token = searchParams.get('token');
        if (!token) {
          throw new Error('No token provided');
        }
        const userData = await handleGoogleCallback(token);
        
        if (!userData) {
          throw new Error('Failed to authenticate');
        }

        // 3. Update auth context and redirect
        login(userData);
        navigate('/trends', { replace: true });

      } catch (error) {
        console.error('Authentication error:', error);
        // Clean up and redirect to login on failure
        localStorage.removeItem('token');
        navigate('/login', { state: { error: 'Authentication failed' }, replace: true });
      }
    };

    authenticateUser();
  }, [login, navigate, searchParams]);

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
      <Spinner animation="border" role="status">
        <span className="visually-hidden">Authenticating...</span>
      </Spinner>
    </div>
  );
};

export default AuthSuccess;