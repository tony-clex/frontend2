import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  getSessionPollsHost,
  createPoll,
  makePollLive,
  deletePoll,
} from '../../api/api';
import './SessionDetails.css';

const SessionDetails = ({ token }) => {
  const { sessionId } = useParams();

  const [question, setQuestion] = useState('');
  const [type, setType] = useState('single');
  const [options, setOptions] = useState(['', '']); // start with 2 empty options
  const [polls, setPolls] = useState([]);
  const [message, setMessage] = useState('');

  // Load polls on mount
  useEffect(() => {
    const fetchPolls = async () => {
      try {
        const res = await getSessionPollsHost(sessionId, token);
        setPolls(res.data);
      } catch (err) {
        console.error('Error fetching polls:', err);
      }
    };
    fetchPolls();
  }, [sessionId, token]);

  // Create poll
  const handleCreatePoll = async (e) => {
    e.preventDefault();
    try {
      const res = await createPoll(sessionId, { question, type, options }, token);
      setPolls([res.data.poll, ...polls]);
      setMessage('Poll created (draft)');
      setQuestion('');
      setOptions(['', '']);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Error creating poll');
    }
  };

  // Make poll live
  const handleMakeLive = async (pollId) => {
    try {
      const res = await makePollLive(sessionId, pollId, token);
      setPolls(polls.map((p) => (p.id === pollId ? res.data.poll : p)));
    } catch (err) {
      alert('Error making poll live');
    }
  };

  // Delete poll
  const handleDeletePoll = async (pollId) => {
    try {
      await deletePoll(sessionId, pollId, token);
      setPolls(polls.filter((p) => p.id !== pollId));
    } catch (err) {
      alert('Error deleting poll');
    }
  };

  // Manage options
  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  return (
    <div className="session-details">
      <h2>Manage Polls</h2>

      {/* Create Poll Form */}
      <form className="poll-form" onSubmit={handleCreatePoll}>
        <input
          placeholder="Poll question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          required
        />

        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="single">Single Choice</option>
          <option value="multiple">Multiple Choice</option>
          <option value="open">Open Text</option>
        </select>

        {type !== 'open' && (
          <div className="options-list">
            {options.map((opt, i) => (
              <input
                key={i}
                placeholder={`Option ${i + 1}`}
                value={opt}
                onChange={(e) => handleOptionChange(i, e.target.value)}
              />
            ))}
            <button
              type="button"
              onClick={() => setOptions([...options, ''])}
              className="add-option-btn"
            >
              + Add Option
            </button>
          </div>
        )}

        <button type="submit" className="create-btn">
          Create Poll
        </button>
      </form>

      {message && <p className="message">{message}</p>}

      {/* Poll List */}
      <div className="polls-list">
        <h3>Existing Polls</h3>
        {polls.length === 0 ? (
          <p>No polls yet</p>
        ) : (
          polls.map((poll) => (
            <div key={poll.id} className="poll-card">
              <p>
                <b>{poll.question}</b> ({poll.type}) — {poll.status}
              </p>

              {poll.options && poll.options.length > 0 && (
                <ul>
                  {poll.options.map((opt) => (
                    <li key={opt.id}>{opt.text}</li>
                  ))}
                </ul>
              )}

              {poll.status === 'draft' && (
                <button onClick={() => handleMakeLive(poll.id)} className="live-btn">
                  Make Live
                </button>
              )}
              <button onClick={() => handleDeletePoll(poll.id)} className="delete-btn">
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SessionDetails;
