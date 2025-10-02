import React from 'react';
import './PollCard.css';

const PollCard = ({ poll, onSubmit }) => (
  <div className="poll-card">
    <h4>{poll.question}</h4>
    {poll.type !== 'open' && poll.options.map(opt => (
      <button key={opt.id} onClick={() => onSubmit(poll.id, opt.id)}>
        {opt.text}
      </button>
    ))}
    {poll.type === 'open' && (
      <input
        type="text"
        placeholder="Your answer"
        onBlur={(e) => onSubmit(poll.id, null, e.target.value)}
      />
    )}
  </div>
);

export default PollCard;
