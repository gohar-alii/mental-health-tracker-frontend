import React from 'react';
import { Button } from 'react-bootstrap';
import { FcGoogle } from 'react-icons/fc';
import { handleGoogleLogin } from '../services/auth';

const Login = () => {
  return (
    <Button 
      variant="outline-primary" 
      onClick={handleGoogleLogin}
      className="d-flex align-items-center gap-2"
    >
      <FcGoogle size={20} />
      Continue with Google
    </Button>
  );
};

export default Login;