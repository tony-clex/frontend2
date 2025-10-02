import React, { useEffect, useState } from 'react';
import { getHostSessions } from '../../api/api';
import SessionCard from '../../components/SessionCard/SessionCard';
import './Dashboard.css';

const Dashboard = ({ token }) => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await getHostSessions(token);
        setSessions(res.data);
      } catch (err) {
        console.error('Error fetching sessions:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSessions();
  }, [token]);

  return (
    <div className="dashboard">
      <h2>Your Sessions</h2>

      {loading ? (
        <p>Loading sessions...</p>
      ) : sessions.length === 0 ? (
        <p>No sessions yet. Create one to get started!</p>
      ) : (
        <div className="sessions-grid">
          {sessions.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
