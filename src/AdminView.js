import React, { useEffect, useState } from 'react';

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

export default AdminView;
