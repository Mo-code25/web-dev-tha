import React, { useState } from 'react';
import { useAdminAuth } from '../context/AdminAuthContext';

function AdminLogin() {
  const { auth, login, logout } = useAdminAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  if (auth) {
    return (
      <div style={{ marginBottom: '1rem' }}>
        Eingeloggt als <strong>{auth.username}</strong>
        <button onClick={logout} style={{ marginLeft: '1rem' }}>Logout</button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username, password);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
      <input placeholder="Benutzername" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input placeholder="Passwort" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  );
}

export default AdminLogin;
