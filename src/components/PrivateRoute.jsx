import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Spinner } from 'react-bootstrap';

const PrivateRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div className="d-flex justify-content-center p-5"><Spinner animation="border" /></div>;
  }

  return user ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;