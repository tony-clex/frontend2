import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-page">
      <div className="content">
        <h1>Welcome to JT Polls</h1>
        <p>Create, manage, and participate in live polls easily.</p>

        <div className="home-actions">
          <Link to="/login" className="btn primary">Login</Link>
          <Link to="/register" className="btn secondary">Register</Link>
          <Link to="/join-session" className="btn outline">Join a Session</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
