import { useState, useEffect } from "react";

export default function RoomForm() {
  const [rooms, setRooms] = useState(() => {
    const savedRooms = localStorage.getItem("rooms");
    return savedRooms ? JSON.parse(savedRooms) : [];
  });

  const [room, setRoom] = useState({
    roomNumber: "",
    roomType: "",
    floor: "",
    capacity: "",
    price: "",
    status: "Available",
    description: "",
  });

  useEffect(() => {
    localStorage.setItem("rooms", JSON.stringify(rooms));
  }, [rooms]);

  const handleChange = (e) => {
    setRoom({
      ...room,
      [e.target.name]: e.target.value,
    });
  };

  const addRoom = () => {
    if (
      !room.roomNumber ||
      !room.roomType ||
      !room.floor ||
      !room.capacity ||
      !room.price
    ) {
      alert("Please fill all required fields");
      return;
    }

    const newRoom = {
      id: Date.now(),
      ...room,
    };

    setRooms([...rooms, newRoom]);

    setRoom({
      roomNumber: "",
      roomType: "",
      floor: "",
      capacity: "",
      price: "",
      status: "Available",
      description: "",
    });
  };

  return (
    <div className="max-w-5xl mx-auto mt-8 shadow-lg rounded-lg p-6"
     
    >

      <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">
        Add New Room
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <input
          type="text"
          name="roomNumber"
          placeholder="Room Number"
          value={room.roomNumber}
          onChange={handleChange}
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          name="roomType"
          value={room.roomType}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        >
          <option value="">Select Room Type</option>
          <option>Single</option>
          <option>Double</option>
          <option>Deluxe</option>
          <option>Suite</option>
        </select>

        <input
          type="number"
          name="floor"
          placeholder="Floor"
          value={room.floor}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          name="capacity"
          placeholder="Capacity"
          value={room.capacity}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          name="price"
          placeholder="Price Per Night"
          value={room.price}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <select
          name="status"
          value={room.status}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        >
          <option>Available</option>
          <option>Occupied</option>
          <option>Maintenance</option>
        </select>

      </div>

      <textarea
        rows="4"
        name="description"
        placeholder="Room Description"
        value={room.description}
        onChange={handleChange}
        className="border p-3 rounded-lg w-full mt-5"
      ></textarea>

      <button
        onClick={addRoom}
        className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Add Room
      </button>

      <hr className="my-8" />

      <h3 className="text-2xl font-semibold mb-4">
        Room List
      </h3>

      {rooms.length === 0 ? (
        <p className="text-gray-500">No rooms added.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {rooms.map((r) => (
            <div
              key={r.id}
              className="border rounded-lg shadow-md p-5 bg-gray-50"
            >
              <h4 className="text-xl font-bold text-blue-600">
                Room {r.roomNumber}
              </h4>

              <p><strong>Type:</strong> {r.roomType}</p>
              <p><strong>Floor:</strong> {r.floor}</p>
              <p><strong>Capacity:</strong> {r.capacity} Persons</p>
              <p><strong>Price:</strong> ₹{r.price}</p>
              <p><strong>Status:</strong> {r.status}</p>
              <p><strong>Description:</strong> {r.description}</p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}