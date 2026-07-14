import { Link } from "react-router-dom";

export default function Header() {

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/";
  };

  return (
    <div className="bg-white shadow px-8 py-4 flex justify-between items-center">

      {/* Logo */}
      <h1 className="text-2xl font-bold text-emerald-600">
        Omah Isun
      </h1>

      {/* Menu */}
      <div className="flex items-center gap-6">

        <Link to="/" className="hover:text-emerald-600 font-medium">
          Home
        </Link>

        <a href="/#about" className="hover:text-emerald-600 font-medium">
          About
        </a>

        <a href="/#rooms" className="hover:text-emerald-600 font-medium">
          Rooms
        </a>

        <a href="/#gallery" className="hover:text-emerald-600 font-medium">
          Gallery
        </a>

        <a href="/#contact" className="hover:text-emerald-600 font-medium">
          Contact
        </a>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

    </div>
  );
}