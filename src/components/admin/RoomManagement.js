import React from 'react';

function RoomManagement() {
  return (
    <div className="container mt-4">
      <h1>Room Management</h1>

      <form>
        <input type="text" placeholder="Room No" className="form-control mb-3" />
        <input type="number" placeholder="Capacity" className="form-control mb-3" />
        <button className="btn btn-primary" type="submit">Add Room</button>
      </form>

      <ul className="list-group mt-4">
        <li className="list-group-item d-flex justify-content-between align-items-center">
          Room 101
          <button className="btn btn-danger btn-sm">Delete</button>
        </li>
      </ul>
    </div>
  );
}

export default RoomManagement;
