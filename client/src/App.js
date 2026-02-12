import React, { useState, useEffect } from 'react';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import { checkHealth } from './services/api';
import './App.css';

function App() {
  const [refresh, setRefresh] = useState(0);
  const [appStatus, setAppStatus] = useState(null);

  useEffect(() => {
    checkAppHealth();
  }, []);

  const checkAppHealth = async () => {
    try {
      const response = await checkHealth();
      setAppStatus(response.data);
    } catch (err) {
      console.error('Health check failed:', err);
      setAppStatus({ status: 'ERROR', message: 'Failed to connect to server' });
    }
  };

  const handleUserCreated = () => {
    setRefresh((prev) => prev + 1);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>MERN Stack Application</h1>
        {appStatus && (
          <div className={`status ${appStatus.status === 'OK' ? 'online' : 'offline'}`}>
            Status: {appStatus.status} - {appStatus.message}
          </div>
        )}
      </header>
      <main className="App-main">
        <div className="container">
          <UserForm onUserCreated={handleUserCreated} />
          <UserList refresh={refresh} />
        </div>
      </main>
      <footer className="App-footer">
        <p>&copy; 2026 MERN Stack Application. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
