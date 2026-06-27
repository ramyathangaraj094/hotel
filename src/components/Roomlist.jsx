import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RoomList() {
  const navigate = useNavigate();

  const [category, setCategory] = useState("All");

  const rooms = [
    {
      id: 1,
      hotelName: "Grand Palace",
      roomNumber: "101",
      type: "Single",
      category: "Standard",
      price: 2000,
      image: "https://picsum.photos/400/250?random=1",
      status: "Available",
    },
    {
      id: 2,
      hotelName: "Royal Residency",
      roomNumber: "102",
      type: "Double",
      category: "Deluxe",
      price: 3500,
      image: "https://picsum.photos/400/250?random=2",
      status: "Occupied",
    },
    {
      id: 3,
      hotelName: "Ocean View",
      roomNumber: "201",
      type: "Suite",
      category: "Luxury",
      price: 6000,
      image: "https://picsum.photos/400/250?random=3",
      status: "Available",
    },
    {
      id: 4,
      hotelName: "Mountain Inn",
      roomNumber: "301",
      type: "Deluxe",
      category: "Premium",
      price: 4500,
      image: "https://picsum.photos/400/250?random=4",
      status: "Maintenance",
    },
    {
      id: 5,
      hotelName: "Sunrise Hotel",
      roomNumber: "401",
      type: "Single",
      category: "Standard",
      price: 2200,
      image: "https://picsum.photos/400/250?random=5",
      status: "Available",
    },
    {
      id: 6,
      hotelName: "Green Valley Resort",
      roomNumber: "402",
      type: "Double",
      category: "Deluxe",
      price: 3800,
      image: "https://picsum.photos/400/250?random=6",
      status: "Available",
    },
    {
      id: 7,
      hotelName: "Golden Crown",
      roomNumber: "501",
      type: "Suite",
      category: "Luxury",
      price: 7000,
      image: "https://picsum.photos/400/250?random=7",
      status: "Occupied",
    },
    {
      id: 8,
      hotelName: "Blue Lagoon",
      roomNumber: "502",
      type: "Deluxe",
      category: "Premium",
      price: 5000,
      image: "https://picsum.photos/400/250?random=8",
      status: "Available",
    },
    {
      id: 9,
      hotelName: "City Comfort",
      roomNumber: "601",
      type: "Single",
      category: "Economy",
      price: 1800,
      image: "https://picsum.photos/400/250?random=9",
      status: "Available",
    },
    {
      id: 10,
      hotelName: "Silver Sand Resort",
      roomNumber: "602",
      type: "Double",
      category: "Deluxe",
      price: 4200,
      image: "https://picsum.photos/400/250?random=10",
      status: "Occupied",
    },
    {
      id: 11,
      hotelName: "Paradise Stay",
      roomNumber: "701",
      type: "Suite",
      category: "Luxury",
      price: 8000,
      image: "https://picsum.photos/400/250?random=11",
      status: "Available",
    },
    {
      id: 12,
      hotelName: "Elite Residency",
      roomNumber: "702",
      type: "Family",
      category: "Premium",
      price: 5500,
      image: "https://picsum.photos/400/250?random=12",
      status: "Available",
    },
  ];

  const filteredRooms =
    category === "All"
      ? rooms
      : rooms.filter((room) => room.category === category);

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold text-center text-white mb-8">
        Hotel Room List
      </h1>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {["All", "Standard", "Deluxe", "Luxury", "Economy", "Premium"].map(
          (cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-5 py-2 rounded-full font-semibold ${
                category === cat
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      {/* Hotel Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRooms.map((room) => (
          <div
            key={room.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <img
              src={room.image}
              alt={room.hotelName}
              className="w-full h-52 object-cover"
            />

            <div className="p-5">
              <h2 className="text-2xl font-bold text-blue-600">
                {room.hotelName}
              </h2>

              <p className="mt-2">
                <strong>Room:</strong> {room.roomNumber}
              </p>

              <p>
                <strong>Type:</strong> {room.type}
              </p>

              <p>
                <strong>Category:</strong> {room.category}
              </p>

              <p>
                <strong>Price:</strong> ₹{room.price}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={
                    room.status === "Available"
                      ? "text-green-600 font-bold"
                      : room.status === "Occupied"
                      ? "text-red-600 font-bold"
                      : "text-yellow-600 font-bold"
                  }
                >
                  {room.status}
                </span>
              </p>

              <button
                onClick={() => navigate("/booking", { state: { room } })}
                className="w-full mt-5 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}