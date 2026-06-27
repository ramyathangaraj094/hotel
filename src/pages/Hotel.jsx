import { useState, useEffect } from "react";

import RoomList from "../components/Roomlist";


export default function Hotel() {
  // Declare state first
  const [rooms, setRooms] = useState([]);
  const [guests, setGuests] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    setRooms(JSON.parse(localStorage.getItem("rooms")) || []);
    setGuests(JSON.parse(localStorage.getItem("guests")) || []);
    setBookings(JSON.parse(localStorage.getItem("bookings")) || []);
  }, []);

  useEffect(() => {
    localStorage.setItem("rooms", JSON.stringify(rooms));
  }, [rooms]);

  useEffect(() => {
    localStorage.setItem("guests", JSON.stringify(guests));
  }, [guests]);

  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  return (
    <div className="mx-auto p-6"
    style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600')",
      }}
    >

      <RoomList rooms={rooms} />
      
    </div>
  );
}