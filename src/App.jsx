import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login";
import Navbar from "./components/Navbar";
import BookingForm from "./components/BookingForm";
import Home from "./pages/Home";
import About from "./pages/About";
import Hotel from "./pages/Hotel";
import BookingList from "./components/Bookinglist";

function PrivateRoute({ children }) {
  const login = localStorage.getItem("login");

  return login ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <>
      <Navbar />
<Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/hotel" element={<Hotel />} />
        <Route path="/booking" element={<BookingForm />} />
        <Route path="/bookinglist" element={<BookingList />} />
    </Routes>
    </>
  );
}