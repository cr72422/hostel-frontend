import React, { useState } from 'react';
import axios from 'axios';

function VisitorEntry() {
  const [visitorName, setVisitorName] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!visitorName.trim() || !relation.trim()) {
      setMessage('Please enter all details');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/visitors', { name: visitorName, relation }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage(res.data.message);
      setVisitorName('');
      setRelation('');
    } catch (err) {
      setMessage(err.response?.data?.error || 'Failed to log visitor');
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto' }}>
      <h2>Visitor Entry</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input value={visitorName} onChange={e => setVisitorName(e.target.value)} placeholder="Visitor Name" />
        <input value={relation} onChange={e => setRelation(e.target.value)} placeholder="Relation with Student" />
        <button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</button>
      </form>
    </div>
  );
}

export default VisitorEntry;
