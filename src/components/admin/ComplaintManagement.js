import React from 'react';

function ComplaintManagement() {
  return (
    <div className="container mt-4">
      <h1>Complaint Management</h1>

      <ul className="list-group">
        <li className="list-group-item d-flex justify-content-between align-items-center">
          <span><strong>Jane Doe</strong>: Room not clean.</span>
          <button className="btn btn-danger btn-sm">Delete</button>
        </li>
      </ul>
    </div>
  );
}

export default ComplaintManagement;
