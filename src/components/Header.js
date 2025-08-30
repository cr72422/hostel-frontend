import React from 'react';
import { useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token'); // Clear JWT token
    navigate('/login');               // Redirect to login page
  };

  return (
    <header style={{ padding: '10px', background: '#eee', marginBottom: '20px' }}>
      <button onClick={logout}>Logout</button>
    </header>
  );
}

export default Header;
