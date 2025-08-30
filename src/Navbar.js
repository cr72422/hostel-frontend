import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ isLoggedIn, role }) {
  return (
    <nav style={{ marginBottom: 20 }}>
      <Link to="/register" style={{ marginRight: 10 }}>Register</Link>
      <Link to="/login" style={{ marginRight: 10 }}>Login</Link>
      {isLoggedIn && <Link to="/dashboard" style={{ marginRight: 10 }}>Dashboard</Link>}
      {isLoggedIn && <Link to="/rooms" style={{ marginRight: 10 }}>Rooms</Link>}
      {isLoggedIn && role === 'admin' && <Link to="/admin">Admin View</Link>}
    </nav>
  );
}

export default Navbar;
