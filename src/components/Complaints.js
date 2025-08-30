import React, { useState } from 'react';
import axios from 'axios';

function Complaints() {
  const [complaint, setComplaint] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!complaint.trim()) {
      setMessage('Please enter a complaint.');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      // Assuming API requires token for auth
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/complaints', { text: complaint }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage(res.data.message);
      setComplaint('');
    } catch (err) {
      setMessage(err.response?.data?.error || 'Failed to submit complaint');
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto' }}>
      <h2>File Complaint</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <textarea 
          rows="4" 
          value={complaint} 
          onChange={e => setComplaint(e.target.value)} 
          placeholder="Describe your complaint here"
        />
        <button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</button>
      </form>
    </div>
  );
}

export default Complaints;
