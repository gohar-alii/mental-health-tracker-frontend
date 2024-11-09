import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';
import './styles.css';
import Login from './pages/Login';
import AuthSuccess from './components/AuthSuccess';
import PrivateRoute from './components/PrivateRoute';
import { AuthProvider } from './contexts/AuthContext';
import DailyLogForm from './pages/DailyLogForm';
import AppNavbar from './components/Navbar';
import TrendsPage from './pages/Trends';

function App() {
  return (
    <Router>

    <AuthProvider>
    <AppNavbar/>

        <Routes>
          <Route path="/dailyLog" element={
            <PrivateRoute>
              <DailyLogForm />
            </PrivateRoute>
          } />
          <Route path="/trends" element={
            <PrivateRoute>
              <TrendsPage />
            </PrivateRoute>
          } />
          <Route path="/auth/success" element={<AuthSuccess />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Login />} />
        </Routes>
        <ToastContainer position="top-right" autoClose={5000} />
    </AuthProvider>
    </Router>

  );
}

export default App;