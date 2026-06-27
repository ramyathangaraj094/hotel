import { useEffect, useState } from "react";

function BookingList(){

const [bookings,setBookings]=useState([]);

const [editId,setEditId]=useState(null);

const [form,setForm]=useState({
    destination:"",
    checkIn:"",
    checkOut:"",
    guests:1
});

useEffect(()=>{

setBookings(
JSON.parse(localStorage.getItem("searchBookings"))||[]
);

},[]);

const deleteBooking=(id)=>{

const data=bookings.filter((b)=>b.id!==id);

setBookings(data);

localStorage.setItem(
"searchBookings",
JSON.stringify(data)
);

};

const editBooking=(b)=>{

setEditId(b.id);

setForm(b);

};

const updateBooking=()=>{

const data=bookings.map((b)=>

b.id===editId ? form : b

);

setBookings(data);

localStorage.setItem(
"searchBookings",
JSON.stringify(data)
);

setEditId(null);

};
return (
  <div
    className="min-h-screen bg-cover bg-center py-10"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600')",
    }}
  >
    {/* Overlay */}
    <div className="min-h-screen bg-black/60">

      <div className="max-w-7xl mx-auto p-10">

        <h1 className="text-4xl font-bold text-center text-white mb-8">
          Booking List
        </h1>

        {/* Update Form */}
        {editId && (
          <div className="bg-white rounded-lg p-6 shadow-lg mb-8">

            <h2 className="text-2xl font-bold mb-4">
              Update Booking
            </h2>

            <div className="grid md:grid-cols-4 gap-4">

              <input
                value={form.destination}
                onChange={(e) =>
                  setForm({
                    ...form,
                    destination: e.target.value,
                  })
                }
                placeholder="Destination"
                className="border p-3 rounded"
              />

              <input
                type="date"
                value={form.checkIn}
                onChange={(e) =>
                  setForm({
                    ...form,
                    checkIn: e.target.value,
                  })
                }
                className="border p-3 rounded"
              />

              <input
                type="date"
                value={form.checkOut}
                onChange={(e) =>
                  setForm({
                    ...form,
                    checkOut: e.target.value,
                  })
                }
                className="border p-3 rounded"
              />

              <input
                type="number"
                value={form.guests}
                onChange={(e) =>
                  setForm({
                    ...form,
                    guests: e.target.value,
                  })
                }
                className="border p-3 rounded"
              />

            </div>

            <button
              onClick={updateBooking}
              className="mt-5 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded"
            >
              Update Booking
            </button>

          </div>
        )}

        {/* JSON Data */}
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">

          <table className="w-full">

            <thead className="bg-blue-600 text-white">

              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Destination</th>
                <th className="p-4">Check In</th>
                <th className="p-4">Check Out</th>
                <th className="p-4">Guests</th>
                <th className="p-4">Action</th>
              </tr>

            </thead>

            <tbody>

              {bookings.length > 0 ? (
                bookings.map((b) => (
                  <tr
                    key={b.id}
                    className="border-b hover:bg-gray-100"
                  >
                    <td className="p-4">{b.id}</td>
                    <td className="p-4">{b.destination}</td>
                    <td className="p-4">{b.checkIn}</td>
                    <td className="p-4">{b.checkOut}</td>
                    <td className="p-4 text-center">{b.guests}</td>

                    <td className="p-4 flex gap-2">

                      <button
                        onClick={() => editBooking(b)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
                      >
                        Update
                      </button>

                      <button
                        onClick={() => deleteBooking(b.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                      >
                        Delete
                      </button>

                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center p-6 text-gray-500"
                  >
                    No Booking Records Found
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {/* JSON Preview */}
        <div className="mt-10 bg-gray-900 text-green-400 rounded-lg p-5 overflow-auto">
          <h2 className="text-xl font-bold text-white mb-3">
            JSON Data (localStorage)
          </h2>

          <pre>
            {JSON.stringify(bookings, null, 2)}
          </pre>
        </div>

      </div>

    </div>
  </div>
);

}
export default BookingList;