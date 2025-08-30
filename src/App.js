import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';

// Navbar component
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

// Register component
function Register() {
  const [formData, setFormData] = useState({
    name: '',
    admission_no: '',
    contact: '',
    email: '',
    address: '',
    password: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    setMessage(data.message || data.error);
    setFormData({ name: '', admission_no: '', contact: '', email: '', address: '', password: '' });
  };

  return (
    <div>
      <h2>Register Student</h2>
      <form onSubmit={handleSubmit}>
        {['name', 'admission_no', 'contact', 'email', 'address', 'password'].map(field => (
          <div key={field}>
            <label>{field.replace('_', ' ').toUpperCase()}</label><br />
            <input
              type={field === 'password' ? 'password' : 'text'}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        <button type="submit">Register</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

// Login component
function Login({ onLogin }) {
  const [formData, setFormData] = useState({ admission_no: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    if (res.ok) {
      setMessage(data.message);
      onLogin(data.role || 'student');
      if (data.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } else {
      setMessage(data.error);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Admission No:</label><br />
          <input type="text" name="admission_no" value={formData.admission_no} onChange={handleChange} required />
        </div>
        <div>
          <label>Password:</label><br />
          <input type="password" name="password" value={formData.password} onChange={handleChange} required />
        </div>
        <button type="submit">Login</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

// Dashboard component
function Dashboard() {
  return (
    <div>
      <h1>Welcome to the Student Dashboard</h1>
      <p>This is your home page!</p>
    </div>
  );
}

// RoomView component
function RoomView() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/rooms')
      .then(res => res.json())
      .then(data => setRooms(data));
  }, []);

  return (
    <div>
      <h2>Rooms</h2>
      <ul>
        {rooms.map(room => (
          <li key={room.id}>
            Room: {room.room_no}, Type: {room.type}, Capacity: {room.capacity}
          </li>
        ))}
      </ul>
    </div>
  );
}

// AdminView component
function AdminView() {
  const [students, setStudents] = useState([]);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/students')
      .then(res => res.json())
      .then(data => setStudents(data));
    fetch('http://localhost:5000/complaints')
      .then(res => res.json())
      .then(data => setComplaints(data));
  }, []);

  return (
    <div>
      <h2>Admin View</h2>
      <h3>Students</h3>
      <ul>
        {students.map(s => (
          <li key={s.admission_no}>{s.name} ({s.admission_no})</li>
        ))}
      </ul>
      <h3>Complaints</h3>
      <ul>
        {complaints.map(c => (
          <li key={c.id}>{c.subject}: {c.description}</li>
        ))}
      </ul>
    </div>
  );
}

// Main App component
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(""); // 'admin' or 'student'

  return (
    <Router>
      <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
        <Navbar isLoggedIn={isLoggedIn} role={role} />
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login onLogin={(role) => { setIsLoggedIn(true); setRole(role); }} />} />
          <Route path="/rooms" element={isLoggedIn ? <RoomView /> : <Navigate to="/login" />} />
          <Route path="/dashboard" element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/admin" element={isLoggedIn && role === 'admin' ? <AdminView /> : <Navigate to="/login" />} />
          <Route path="/" element={<Navigate to="/register" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
