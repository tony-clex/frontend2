import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getSessionPolls, submitPollResponse } from '../../api/api';


const ParticipantPolls = () => {
  const { sessionId } = useParams();
  const participantId = localStorage.getItem('participantId'); // set after join
  const [polls, setPolls] = useState([]);
  const [answers, setAnswers] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchPolls = async () => {
      try {
        const res = await getSessionPolls(sessionId);
        setPolls(res.data.polls);
      } catch (err) {
        console.error('Error fetching polls:', err);
      }
    };
    fetchPolls();
  }, [sessionId]);

  const handleChange = (pollId, value) => {
    setAnswers({ ...answers, [pollId]: value });
  };

  const handleSubmit = async (pollId) => {
    try {
      const answer = answers[pollId];
      if (!answer) return setMessage('Please select or enter an answer.');

      await submitPollResponse(pollId, {
        participantId,
        optionId: answer.optionId || null,
        optionIds: answer.optionIds || null,
        textResponse: answer.textResponse || null,
      });
      setMessage('Response submitted!');
    } catch (err) {
      setMessage(err.response?.data?.error || 'Error submitting response');
    }
  };

  return (
    <div className="participant-polls">
      <h2>Answer Polls</h2>
      {message && <p className="message">{message}</p>}

      {polls.length === 0 ? (
        <p>No active polls yet.</p>
      ) : (
        <div className="polls-list">
          {polls.map((poll) => (
            <div key={poll.id} className="poll-card">
              <p>
                <b>{poll.question}</b> ({poll.type}) {poll.status && `— ${poll.status}`}
              </p>

              {/* Open text poll */}
              {poll.type === 'open' && (
                <textarea
                  placeholder="Type your answer here"
                  value={answers[poll.id]?.textResponse || ''}
                  onChange={(e) =>
                    handleChange(poll.id, { ...answers[poll.id], textResponse: e.target.value })
                  }
                />
              )}

              {/* Single or multiple choice */}
              {(poll.type === 'single' || poll.type === 'multiple') && poll.options && (
                <div className="options-list">
                  {poll.options.map((opt) => (
                    <label key={opt.id}>
                      <input
                        type={poll.type === 'single' ? 'radio' : 'checkbox'}
                        name={`poll-${poll.id}`}
                        value={opt.id}
                        checked={
                          poll.type === 'single'
                            ? answers[poll.id]?.optionId === opt.id
                            : answers[poll.id]?.optionIds?.includes(opt.id) || false
                        }
                        onChange={(e) => {
                          if (poll.type === 'single') {
                            handleChange(poll.id, { optionId: opt.id });
                          } else {
                            const prev = answers[poll.id]?.optionIds || [];
                            if (e.target.checked) {
                              handleChange(poll.id, { optionIds: [...prev, opt.id] });
                            } else {
                              handleChange(poll.id, { optionIds: prev.filter((id) => id !== opt.id) });
                            }
                          }
                        }}
                      />
                      {opt.text}
                    </label>
                  ))}
                </div>
              )}

              <button onClick={() => handleSubmit(poll.id)}>Submit</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ParticipantPolls;
