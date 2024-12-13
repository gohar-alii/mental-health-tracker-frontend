// services/websocket.js
import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
    this.connectionPromise = null;
  }

  async connect(token) {
    if (this.connectionPromise) {
      return this.connectionPromise;
    }

    if (this.socket?.connected) {
      return this.socket;
    }

    // Disconnect existing socket if any
    this.disconnect();

    this.connectionPromise = new Promise((resolve, reject) => {
      this.socket = io('http://localhost:5000', {
        auth: { token },
        path: '/socket.io',
        transports: ['websocket'],
        reconnection: true,
        reconnectionAttempts: Infinity,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        timeout: 20000,
        withCredentials: true,
        autoConnect: true
      });

      // Connection timeout
      const connectTimeout = setTimeout(() => {
        this.cleanup();
        reject(new Error('Connection timeout'));
      }, 15000);

      const onConnect = () => {
        clearTimeout(connectTimeout);
        this.removeConnectionListeners();
        console.log('Socket.IO connected with ID:', this.socket.id);
        resolve(this.socket);
      };

      const onConnectError = (err) => {
        clearTimeout(connectTimeout);
        this.cleanup();
        console.error('Socket.IO connection error:', err.message);
        reject(err);
      };

      this.socket.once('connect', onConnect);
      this.socket.once('connect_error', onConnectError);
    });

    return this.connectionPromise.finally(() => {
      this.connectionPromise = null;
    });
  }

  cleanup() {
    this.removeConnectionListeners();
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  removeConnectionListeners() {
    if (this.socket) {
      this.socket.off('connect');
      this.socket.off('connect_error');
    }
  }

  disconnect() {
    this.cleanup();
    this.listeners.forEach((callback, event) => {
      this.socket?.off(event, callback);
    });
    this.listeners.clear();
  }

  async subscribe(userId) {
    if (!this.socket) {
      throw new Error('Socket not connected');
    }

    try {
      const response = await new Promise((resolve, reject) => {
        this.socket.timeout(5000).emit('subscribe', { userId }, (err, response) => {
          if (err) {
            reject(err);
          } else if (response?.error) {
            reject(new Error(response.error));
          } else {
            resolve(response);
          }
        });
      });
      return response;
    } catch (error) {
      console.error('Subscription failed:', error);
      throw error;
    }
  }

  on(event, callback) {
    if (!this.socket) {
      throw new Error('Socket not connected');
    }
    
    // Store the callback reference
    this.listeners.set(event, callback);
    this.socket.on(event, callback);
    
    // Return cleanup function
    return () => {
      this.socket?.off(event, callback);
      this.listeners.delete(event);
    };
  }

  get connected() {
    return this.socket?.connected || false;
  }
}

export const socketService = new SocketService();