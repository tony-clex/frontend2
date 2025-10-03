import React from 'react';
import { Link } from 'react-router-dom';
import './SessionCard.css';

const SessionCard = ({ session }) => {
  return (
    <div className="session-card">
      <h3>{session.name}</h3>
      <p>Code: <b>{session.code}</b></p>
      <Link to={`/session/${session.id}`} className="btn">
        Manage Polls
      </Link>
    </div>
  );
};

export default SessionCard;
