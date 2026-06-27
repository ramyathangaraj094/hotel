import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home(){

const navigate = useNavigate();

const [destination, setDestination] = useState("");
const [checkIn, setCheckIn] = useState("");
const [checkOut, setCheckOut] = useState("");
const [guests, setGuests] = useState(1);

const searchHotel = () => {

    const booking = {
        id: Date.now(),
        destination,
        checkIn,
        checkOut,
        guests
    };

    const bookings =
        JSON.parse(localStorage.getItem("searchBookings")) || [];

    bookings.push(booking);

    localStorage.setItem(
        "searchBookings",
        JSON.stringify(bookings)
    );

    navigate("/hotel");
};

return(
<>
<section className="relative h-screen">

  
    <img
    src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
    className="absolute inset-0 w-full h-full object-cover"/>

    <div className="absolute inset-0 bg-black/45"></div>


    

  

    <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center">

        <div className="px-8"><br />

            <span className="bg-blue-500 text-white px-5 py-2 rounded-full text-sm">
                The Ultimate Hotel Experience
            </span>

            <h1 className="text-6xl font-bold text-white mt-6 leading-tight">

                Discover Your Perfect <br/>

                Gateway Destination

            </h1>

            <p className="text-gray-200 mt-6 max-w-xl">

                Unparalleled luxury and comfort await at the world's
                most exclusive hotels and resorts. Start your journey
                today.

            </p>

          

            <div className="bg-white rounded-xl shadow-xl p-6 mt-10">

                <div className="grid md:grid-cols-5 gap-4">

                    <div>
                        <label className="text-gray-500 text-sm">
                            Destination
                        </label>

                       <input
    type="text"
    placeholder="Destination"
    value={destination}
    onChange={(e)=>setDestination(e.target.value)}
    className="w-full border rounded-lg p-3 mt-2"
/>
                    </div>

                    <div>
                        <label className="text-gray-500 text-sm">
                            Check In
                        </label>

                       <input
    type="date"
    value={checkIn}
    onChange={(e)=>setCheckIn(e.target.value)}
    className="w-full border rounded-lg p-3 mt-2"
/>
                    </div>

                    <div>
                        <label className="text-gray-500 text-sm">
                            Check Out
                        </label>

                       <input
    type="date"
    value={checkOut}
    onChange={(e)=>setCheckOut(e.target.value)}
    className="w-full border rounded-lg p-3 mt-2"
/>
                    </div>

                    <div>
                        <label className="text-gray-500 text-sm">
                            Guests
                        </label>

                       <input
    type="number"
    value={guests}
    onChange={(e)=>setGuests(e.target.value)}
    className="w-full border rounded-lg p-3 mt-2"
/>
                    </div>

                    <div className="flex items-end">

                       <button
    onClick={searchHotel}
    className="bg-black text-white w-full py-3 rounded-lg"
>
    Search
</button>

                    </div>

                </div>

            </div>

        </div>

    </div>

</section>
</>
)

}
export default Home;