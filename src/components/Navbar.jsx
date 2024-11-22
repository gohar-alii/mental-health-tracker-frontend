import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const AppNavbar = () => {
  const { user, logout } = useAuth();

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">Mental Health Tracker</Navbar.Brand>
        {user && (
          <>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link as={Link} to="/dailylog">Daily Log</Nav.Link>
                <Nav.Link as={Link} to="/trends">Trends</Nav.Link>
              </Nav>
              <Nav>
                <Navbar.Text className="me-3">
                  Hi, {user.name}
                </Navbar.Text>
                <Button variant="outline-light" onClick={logout}>
                  Logout
                </Button>
              </Nav>
            </Navbar.Collapse>
          </>
        )}
        {!user && (
          <Nav>
            <Nav.Link as={Link} to="/login">Login</Nav.Link>
          </Nav>
        )}
      </Container>
    </Navbar>
  );
};

export default AppNavbar;