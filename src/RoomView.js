import React, { useEffect, useState } from 'react';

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

export default RoomView;
