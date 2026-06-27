import { useLocation } from "react-router-dom";
import { useState } from "react";
import jsPDF from "jspdf";

export default function BookingForm() {
  const { state } = useLocation();
  const room = state?.room;

  const [guestName, setGuestName] = useState("");
  const [days, setDays] = useState(1);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [paymentType, setPaymentType] = useState("Cash");

  if (!room) {
    return (
      <h2 className="text-center text-2xl mt-10">
        No Room Selected
      </h2>
    );
  }

  const downloadBill = () => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Hotel Booking Bill", 20, 20);

  doc.setFontSize(12);
  doc.text(`Guest Name : ${guestName}`, 20, 40);
  doc.text(`Hotel : ${room.hotelName}`, 20, 50);
  doc.text(`Room : ${room.roomNumber}`, 20, 60);
  doc.text(`Check In : ${checkIn}`, 20, 70);
  doc.text(`Check Out : ${checkOut}`, 20, 80);
  doc.text(`Payment : ${paymentType}`, 20, 90);
  doc.text(`Total : ₹${total}`, 20, 100);

  doc.save("Booking_Bill.pdf");
};

const sendBill = () => {
  const subject = "Hotel Booking Bill";

  const body = `
Guest Name: ${guestName}

Hotel: ${room.hotelName}

Room No: ${room.roomNumber}

Check In: ${checkIn}

Check Out: ${checkOut}

Payment: ${paymentType}

Total: ₹${total}
`;

  window.location.href = `mailto:?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
};
  const total = room.price * days;

  const bookRoom = () => {
    if (!guestName) {
      alert("Enter Guest Name");
      return;
    }

    if (!checkIn) {
      alert("Select Check-In Date");
      return;
    }

    if (!checkOut) {
      alert("Select Check-Out Date");
      return;
    }

    if (days < 1) {
      alert("Enter Valid Number of Days");
      return;
    }

    alert("Booking Successful");
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center py-10"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600')",
      }}
    >
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8  backdrop-blur-md rounded-2xl shadow-2xl p-8">

        {/* Room Details */}
        <div className="p-6">

          <img
            src={room.image}
            alt={room.hotelName}
            className="w-full h-72 rounded-lg object-cover"
          />

          <h2 className="text-3xl font-bold mt-5">
            {room.hotelName}
          </h2>

          <p className="mt-3 text-white">
            <b>Room No :</b> {room.roomNumber}
          </p>

          <p className="text-white">
            <b>Room Type :</b> {room.type}
          </p>

          <p className="text-white">
            <b>Category :</b> {room.category}
          </p>

          <p className="text-2xl text-green-600 font-bold mt-4">
            ₹{room.price} / Night
          </p>

        </div>

        {/* Booking Form */}
        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-3xl font-bold mb-6">
            Hotel Booking
          </h2>

          <input
            type="text"
            placeholder="Guest Name"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="number"
            min="1"
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full border p-3 rounded mb-4"
          />
           <input
            type="input"
            placeholder="food"
            className="w-full border p-3 rounded mb-4"
          />
          <select
            value={paymentType}
            onChange={(e) => setPaymentType(e.target.value)}
            className="w-full border p-3 rounded mb-4"
          >
            <option>Cash</option>
            <option>UPI</option>
          </select>

          <button
            onClick={bookRoom}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
          >
            Confirm Booking
          </button>

          {/* QR Code */}
          {paymentType === "UPI" && (
            <div className="text-center mt-6">

              <h3 className="text-xl font-bold mb-3">
                Scan & Pay
              </h3>

              <img
                className="mx-auto border rounded-lg"
                src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=upi://pay?pa=hotel@upi&pn=SRHotel&am=${total}&cu=INR`}
                alt="QR Code"
              />

              <p className="mt-3 text-lg font-bold text-green-600">
                Amount : ₹{total}
              </p>

            </div>
          )}

          {/* Booking Bill */}

          <div className="mt-8 border-t pt-5">

            <h2 className="text-2xl font-bold mb-4">
              Booking Bill
            </h2>

            <p><b>Guest :</b> {guestName}</p>
            <p><b>Hotel :</b> {room.hotelName}</p>
            <p><b>Room :</b> {room.roomNumber}</p>
            <p><b>Type :</b> {room.type}</p>
            <p><b>Check-In :</b> {checkIn}</p>
            <p><b>Check-Out :</b> {checkOut}</p>
            <p><b>Payment :</b> {paymentType}</p>
            <p><b>Price/Night :</b> ₹{room.price}</p>
            <p><b>No. of Nights :</b> {days}</p>

            <hr className="my-3"/>

            <h2 className="text-3xl font-bold text-green-600">
              Total : ₹{total}
            </h2>
           <button
  onClick={downloadBill}
  className="bg-green-600 text-white px-5 py-2 rounded"
>
  Download Bill
</button>
<button
  onClick={sendBill}
  className="bg-blue-600 text-white px-5 py-2 rounded"
>
  Send Bill
</button>

          </div>

        </div>

      </div>
    </div>
  );
}