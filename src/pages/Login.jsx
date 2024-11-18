import React, { useEffect } from 'react';
import { Container, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoginForm from '../components/LoginForm';

const LoginPage = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && user) {
      // Redirect to dashboard if user is already logged in
      navigate('/trends');
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
        <div>Loading...</div>
      </Container>
    );
  }

  if (user) {
    // While redirecting, show a brief message (this will be very quick)
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
        <div>Redirecting to dashboard...</div>
      </Container>
    );
  }

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <Card className="p-4 shadow-sm" style={{ width: '100%', maxWidth: '400px' }}>
        <Card.Body className="text-center d-flex justify-content-center align-items-center flex-column">
          <h2 className="mb-4">Welcome</h2>
          <p className="mb-4">Sign in to continue</p>
          <LoginForm />
        </Card.Body>
      </Card>
    </Container>
  );
};

export default LoginPage;