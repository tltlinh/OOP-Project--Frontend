import './Login_page.css'
import React, { useState } from 'react';

export default function Login_page({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now call onLogin if provided, otherwise log
    if (typeof onLogin === 'function') onLogin({ username, password });
    // eslint-disable-next-line no-console
    console.log('Login attempt', { username, password });
  };

  return (
    <div className="login-page">
      

      <main className="login-main">
        <form className="login-card" onSubmit={handleSubmit}>
          <h2 className="login-title">Login</h2>

          <label className="field">
            <span className="label">Username</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder=""
              required
            />
          </label>

          <label className="field">
            <span className="label">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=""
              required
            />
          </label>

          <div className="actions">
            <button type="submit" className="btn login-btn">Login</button>
          </div>
        </form>
      </main>
    </div>
  );
}