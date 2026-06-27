import { useState } from "react";

export default function GuestForm({ guests, setGuests }) {
  const [guest, setGuest] = useState({
    fullName: "",
    gender: "",
    age: "",
    mobile: "",
    email: "",
    address: "",
    idProof: "",
    idNumber: "",
    nationality: "",
  });

  const handleChange = (e) => {
    setGuest({
      ...guest,
      [e.target.name]: e.target.value,
    });
  };

  const addGuest = () => {
    if (
      !guest.fullName ||
      !guest.mobile ||
      !guest.email ||
      !guest.idProof
    ) {
      alert("Please fill all required fields");
      return;
    }

    setGuests([
      ...guests,
      {
        id: Date.now(),
        ...guest,
      },
    ]);

    setGuest({
      fullName: "",
      gender: "",
      age: "",
      mobile: "",
      email: "",
      address: "",
      idProof: "",
      idNumber: "",
      nationality: "",
    });
  };

  return (
    <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-8 mt-8">

      <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">
        Add New Guest
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={guest.fullName}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <select
          name="gender"
          value={guest.gender}
          onChange={handleChange}
          className="border rounded-lg p-3"
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={guest.age}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          name="mobile"
          placeholder="Mobile Number"
          value={guest.mobile}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={guest.email}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          name="nationality"
          placeholder="Nationality"
          value={guest.nationality}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <select
          name="idProof"
          value={guest.idProof}
          onChange={handleChange}
          className="border rounded-lg p-3"
        >
          <option value="">Select ID Proof</option>
          <option>Aadhaar Card</option>
          <option>PAN Card</option>
          <option>Passport</option>
          <option>Driving License</option>
          <option>Voter ID</option>
        </select>

        <input
          type="text"
          name="idNumber"
          placeholder="ID Number"
          value={guest.idNumber}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <textarea
          rows="3"
          name="address"
          placeholder="Address"
          value={guest.address}
          onChange={handleChange}
          className="border rounded-lg p-3 lg:col-span-3"
        />

      </div>

      <button
        onClick={addGuest}
        className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
      >
        Add Guest
      </button>

    </div>
  );
}