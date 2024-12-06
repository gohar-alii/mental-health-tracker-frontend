import React, { useState, useEffect, useCallback } from 'react';
import { Container, Tabs, Tab, ButtonGroup, Button, Spinner, Alert, Badge } from 'react-bootstrap';
import MoodChart from '../components/MoodChart';
import AnxietyChart from '../components/AnxietyChart';
import SleepChart from '../components/SleepChart';
import api from '../services/api';
import { socketService } from '../services/websocket';
import { useAuth } from '../contexts/AuthContext';

const TrendsPage = () => {
  const { user } = useAuth();
  const [logs, setLogs] = useState([]);
  const [timeRange, setTimeRange] = useState('week');
  const [isLoading, setIsLoading] = useState(true);
  const [socketError, setSocketError] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [updateCount, setUpdateCount] = useState(0);

  // Process log updates from WebSocket
  const handleLogUpdate = useCallback((updatedLog) => {
    console.log('Received real-time update:', updatedLog);
    setLogs(prevLogs => {
      const existingIndex = prevLogs.findIndex(log => log.id === updatedLog.id);
      if (existingIndex >= 0) {
        // Update existing log
        const updatedLogs = [...prevLogs];
        updatedLogs[existingIndex] = updatedLog;
        return updatedLogs;
      }
      // Add new log (sorted by date)
      const newLogs = [updatedLog, ...prevLogs].sort((a, b) => 
        new Date(a.date) - new Date(b.date)
      );
      return newLogs;
    });
    setUpdateCount(prev => prev + 1);
  }, []);

  // Fetch logs from API
  const fetchLogs = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/logs', { 
        params: { 
          period: timeRange,
          limit: timeRange === 'week' ? 7 : 30
        } 
      });
      setLogs(response.data);
    } catch (error) {
      console.error('Error fetching logs:', error);
      setSocketError(error.response?.data?.message || 'Failed to load logs');
    } finally {
      setIsLoading(false);
    }
  }, [timeRange]);

  // Initialize WebSocket connection and subscriptions
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token || !user) {
      setSocketError('Authentication required');
      return;
    }

    let unsubscribeLogUpdate = () => {};
    let unsubscribeEvents = () => {};

    const setupSocketConnection = async () => {
      try {
        // Connect to Socket.IO
        await socketService.connect(token);
        setIsConnected(true);
        setSocketError(null);

        // Subscribe to updates
        await socketService.subscribe(user.id);
        
        // Listen for log updates
        unsubscribeLogUpdate = socketService.on('logUpdate', handleLogUpdate);

        // Listen for connection status changes
        const unsubscribeDisconnect = socketService.on('disconnect', (reason) => {
          console.log('Disconnected:', reason);
          setIsConnected(false);
          setSocketError('Disconnected from server');
        });

        const unsubscribeReconnect = socketService.on('reconnect', () => {
          console.log('Reconnected');
          setIsConnected(true);
          setSocketError(null);
          // Resubscribe after reconnection
          socketService.subscribe(user.id).catch(err => {
            console.error('Resubscription error:', err);
          });
        });

        unsubscribeEvents = () => {
          unsubscribeDisconnect();
          unsubscribeReconnect();
        };

      } catch (error) {
        console.error('Socket connection error:', error);
        setSocketError(error.message || 'Connection failed');
        setIsConnected(false);
      }
    };

    // Initial data load
    fetchLogs();
    setupSocketConnection();

    return () => {
      unsubscribeLogUpdate();
      unsubscribeEvents();
    };
  }, [user, fetchLogs, handleLogUpdate]);

  // Handle time range changes
  const handleTimeRangeChange = (range) => {
    setTimeRange(range);
  };

  // Handle manual reconnection
  const handleReconnect = async () => {
    try {
      setSocketError(null);
      const token = localStorage.getItem('token');
      if (token) {
        await socketService.connect(token);
        if (user) {
          await socketService.subscribe(user.id);
        }
      }
    } catch (error) {
      setSocketError(error.message);
    }
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">Your Mental Health Trends</h2>
      
      <div className="d-flex justify-content-between align-items-center mb-4">
        <ButtonGroup>
          <Button 
            variant={timeRange === 'week' ? 'primary' : 'outline-primary'}
            onClick={() => handleTimeRangeChange('week')}
          >
            Weekly
          </Button>
          <Button 
            variant={timeRange === 'month' ? 'primary' : 'outline-primary'}
            onClick={() => handleTimeRangeChange('month')}
          >
            Monthly
          </Button>
        </ButtonGroup>

        <div className="d-flex align-items-center">
          {isConnected ? (
            <Badge bg="success" className="me-2">
              <i className="bi bi-lightning-charge-fill me-1"></i>
              Live Updates
              {updateCount > 0 && <span className="ms-2">({updateCount})</span>}
            </Badge>
          ) : (
            <Badge bg="warning" text="dark" className="me-2">
              <i className="bi bi-exclamation-triangle-fill me-1"></i>
              Offline
            </Badge>
          )}
          {socketError && (
            <Button 
              variant="outline-danger" 
              size="sm" 
              onClick={handleReconnect}
              className="ms-2"
            >
              Reconnect
            </Button>
          )}
        </div>
      </div>

      {socketError && (
        <Alert variant="danger" className="mb-4" onClose={() => setSocketError(null)} dismissible>
          {socketError}
        </Alert>
      )}

      {isLoading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Loading your data...</p>
        </div>
      ) : logs.length === 0 ? (
        <Alert variant="info">
          No log data available. Start by submitting your first daily log.
        </Alert>
      ) : (
        <Tabs defaultActiveKey="mood" className="mb-3">
          <Tab eventKey="mood" title="Mood">
            <div className="chart-container" style={{ height: '400px' }}>
              <MoodChart logs={logs} />
            </div>
          </Tab>
          <Tab eventKey="anxiety" title="Anxiety">
            <div className="chart-container" style={{ height: '400px' }}>
              <AnxietyChart logs={logs} />
            </div>
          </Tab>
          <Tab eventKey="sleep" title="Sleep">
            <div className="chart-container" style={{ height: '400px' }}>
              <SleepChart logs={logs} />
            </div>
          </Tab>
        </Tabs>
      )}
    </Container>
  );
};

export default TrendsPage;