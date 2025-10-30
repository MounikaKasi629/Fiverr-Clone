import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../AppContext';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import '../styles/Auth.css';
import { API_BASE } from '../api';

const Login = () => {
  const { setUser } = useContext(AppContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // const handleLogin = () => {
  //   setUser({ email });
  //   navigate('/home');
  // };

  // ✅ Single login handler (calls backend)
  const handleLogin = (e) => {
    e.preventDefault(); // stop page refresh
    fetch(`${API_BASE}/client/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.message === 'Login successful') {
          // Save user info
          localStorage.setItem('client', JSON.stringify(data.client));
          setUser(data.client); // update context if used
          navigate('/client-dashboard'); // go to dashboard
        } else {
          alert(data.message);
        }
      })
      .catch((err) => {
        console.error('Login error:', err);
        alert('Something went wrong during login.');
      });
  };



  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form className="auth-form" onSubmit={e => { e.preventDefault(); handleLogin(); }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      <p>
        Don't have an account? <Link to="/signup">Sign up here</Link>
      </p>
    </div>
  );
};

export default Login;






