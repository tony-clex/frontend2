import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Register from './pages/Register/Register';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import CreateSession from './pages/CreateSession/CreateSession';
import JoinSession from './pages/JoinSession/JoinSession';
import SessionDetails from './pages/SessionDetails/SessionDetails';
import ParticipantSession from './pages/participantsession/ParticipantPoll';
import Home from './pages/Home/Home';   // ✅ make sure this import exists
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  const handleLogin = (t) => setToken(t);

  return (
    <>
      <Navbar />
      <Routes>
        {!token ? (
          <>
            <Route path="/" element={<Home />} />   {/* ✅ Home route */}
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        ) : (
          <>
            {/* Host routes */}
            <Route path="/dashboard" element={<Dashboard token={token} />} />
            <Route path="/create-session" element={<CreateSession token={token} />} />
            <Route path="/session/:sessionId" element={<SessionDetails token={token} />} />

            {/* Participant routes */}
            <Route path="/join-session" element={<JoinSession />} />
            <Route path="/participant/session/:sessionId" element={<ParticipantSession />} />

            <Route path="*" element={<Navigate to="/dashboard" />} />
          </>
        )}
      </Routes>
    </>
  );
}

export default App;
