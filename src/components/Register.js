import React, { useState } from 'react';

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

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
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

export default Register;
