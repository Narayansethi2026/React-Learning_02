import React, { useState } from 'react';

function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError('Dono fields bharna zaroori hai.');
      return;
    }

    if (username === 'admin' && password === '12345') {
      setError('');
      onLoginSuccess();
    } else {
      setError('Invalid credentials! Hint: admin / 12345');
    }
  };

  return (
    <div className="login-card">
      <h2>Welcome Back</h2>
      <p className="login-subtitle">Apne account me login karne ke liye details dalein</p>

      {error && <div className="error-msg">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Username</label>
          <input
            type="text"
            placeholder="admin"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="12345"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="submit-btn">
          Sign In
        </button>
      </form>
    </div>
  );
}

export default Login;