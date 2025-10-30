import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Welcome Card */}
      <div className="home-card welcome-card">
        <h1>Welcome to Fiverr Clone</h1>
        <p>Find the best freelancers or offer your services online!</p>
      </div>

      {/* Role Selection Card */}
      <div className="home-card role-card">
        <h2>Are you a Freelancer or a Client?</h2>
        <p>Select your role to continue</p>
        <div className="role-buttons">
          <button onClick={() => navigate('/client')}>Client</button>
          <button onClick={() => navigate('/freelancer')}>Freelancer</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
