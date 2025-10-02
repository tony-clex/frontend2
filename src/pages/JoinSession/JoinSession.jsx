import React, { useState, useEffect } from 'react';
import { joinSession, getSessionPolls } from '../../api/api';
import { useNavigate } from 'react-router-dom';
import './JoinSession.css';

const JoinSession = () => {
  const [form, setForm] = useState({ sessionCode: '', name: '', email_or_phone: '' });
  const [message, setMessage] = useState('');
  const [isValidCode, setIsValidCode] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // 🔹 Validate session code as user types
  useEffect(() => {
    const checkCode = async () => {
      if (form.sessionCode.length === 6) {
        try {
          await getSessionPolls(form.sessionCode);
          setIsValidCode(true);
          setMessage(`Session ${form.sessionCode} found ✅`);
        } catch {
          setIsValidCode(false);
          setMessage('Invalid session code ❌');
        }
      } else {
        setIsValidCode(null);
        setMessage('');
      }
    };

    checkCode();
  }, [form.sessionCode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await joinSession(form.sessionCode, {
        name: form.name,
        email_or_phone: form.email_or_phone,
      });

      // Save participant info
      localStorage.setItem('participantId', res.data.participantId);

      // ✅ Auto-navigate to session details page
      navigate(`/session/${res.data.sessionId}`);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Error joining session');
    }
  };

  return (
    <div className="join-session">
      <form onSubmit={handleSubmit}>
        <h2>Join Session</h2>
        <input
          name="sessionCode"
          placeholder="Session Code"
          value={form.sessionCode}
          onChange={handleChange}
        />
        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="email_or_phone"
          placeholder="Email or Phone"
          value={form.email_or_phone}
          onChange={handleChange}
        />
        <button type="submit" disabled={isValidCode === false}>
          Join
        </button>
        {message && (
          <p className={`message ${isValidCode ? 'success' : 'error'}`}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default JoinSession;
