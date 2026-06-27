import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  

const [username, setUsername] = useState("");
const [password, setPassword] = useState("");

const [isLoggedIn, setIsLoggedIn] = useState(
  localStorage.getItem("login") === "true"
);

 const login = () => {
  if (
    username.trim() === "user@srhotel.com" &&
    password.trim() === "1234"
  ) {
    localStorage.setItem("login", "true");
    setIsLoggedIn(true);
    navigate("/hotel");
  } else {
    alert("Invalid Username or Password");
  }
};
  const googleLogin = () => {
  localStorage.setItem("login", "true");
  setIsLoggedIn(true);
  navigate("/hotel");
};

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative w-96 bg-white rounded-xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          SR Hotel Login
        </h1>

        <input
          type="text"
          placeholder="Username"
          className="w-full border p-3 rounded mb-4"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-6"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {!isLoggedIn ? (
  <button
    onClick={login}
    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
  >
    Login
  </button>
) : (
  <button
    onClick={() => navigate("/hotel")}
    className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
  >
    Booking List
  </button>
)}
        <button
  onClick={googleLogin}
  className="w-full mt-4 border border-gray-300 py-3 rounded-lg flex items-center justify-center gap-3 hover:bg-gray-100"
>
  <img
    src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
    alt="Google"
    className="w-5 h-5"
  />
  Continue with Google
</button>

        <p className="text-center mt-5 text-gray-600">
          Username: <b>user@srhotel.com</b>
        </p>
        <p className="text-center text-gray-600">
          Password: <b>1234</b>
        </p>
      </div>
    </div>
  );
}