import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("login");
    navigate("/");
  };

  return (
    <nav className="absolute top-0 left-0 w-full z-20">
      <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-white">
          SR Hotel
        </h1>

        {/* Menu */}
        <ul className="flex items-center gap-8 text-white font-medium">

          <li>
            <Link to="/" className="hover:text-yellow-400">
              Home
            </Link>
          </li>

          <li>
            <Link to="/about" className="hover:text-yellow-400">
              About
            </Link>
          </li>

          <li>
            <Link to="/hotel" className="hover:text-yellow-400">
              Hotel
            </Link>
          </li>

          <li>
            <Link
              to="/login"
              className="hover:text-yellow-400"
            >
              Login
            </Link>
          </li>

          <li>
            <button
              onClick={logout}
              className="bg-blue-500 px-5 py-2 rounded-full hover:bg-red-700"
            >
              Logout
            </button>
          </li>

        </ul>
      </div>
    </nav>
  );
}