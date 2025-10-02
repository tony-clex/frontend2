import React, { useState, useEffect } from 'react';
import { createSession, getHostSessions } from '../../api/api';
import SessionCard from '../../components/SessionCard/SessionCard';
import './CreateSession.css';

const CreateSession = ({ token, onSessionCreated }) => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sessions, setSessions] = useState([]);

  // Fetch existing sessions on component mount
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await getHostSessions(token);
        setSessions(res.data);
      } catch (err) {
        console.error('Error fetching sessions:', err);
      }
    };
    fetchSessions();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setMessage('Session name cannot be empty');
      return;
    }
    try {
      const res = await createSession({ name }, token);
      setMessage(res.data.message);
      setSessions([res.data.session, ...sessions]); // Add new session to top
      if (onSessionCreated) onSessionCreated(res.data.session);
      setName('');
    } catch (err) {
      setMessage(err.response?.data?.error || 'Error creating session');
    }
  };

  return (
    <div className="create-session">
      <form onSubmit={handleSubmit}>
        <h2>Create Session</h2>
        <input
          placeholder="Session Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Create</button>
        {message && <p className="message">{message}</p>}
      </form>

      <div className="existing-sessions">
        <h3>Your Sessions</h3>
        {sessions.length === 0 ? (
          <p>No sessions yet.</p>
        ) : (
          sessions.map((session) => <SessionCard key={session.id} session={session} />)
        )}
      </div>
    </div>
  );
};

export default CreateSession;
