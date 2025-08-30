import React from 'react';

function UserManagement() {
  return (
    <div className="container mt-4">
      <h1>User Management</h1>

      <form>
        <input type="text" placeholder="Name" className="form-control mb-3" />
        <input type="text" placeholder="Admission No" className="form-control mb-3" />
        <input type="email" placeholder="Email" className="form-control mb-3" />
        <input type="password" placeholder="Password" className="form-control mb-3" />
        <button className="btn btn-primary" type="submit">Add User</button>
      </form>

      <table className="table table-striped mt-4">
        <thead>
          <tr>
            <th>Name</th>
            <th>Admission No</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* Map user rows here */}
          <tr>
            <td>John Doe</td>
            <td>12345</td>
            <td>john@example.com</td>
            <td><button className="btn btn-danger btn-sm">Delete</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default UserManagement;
