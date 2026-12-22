
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLogin(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLogin(false);
    window.location.href = "/";
  };

  return (
    <div
      className={`fixed top-0 w-full z-50 transition duration-300 ${
        scrolled
          ? "bg-gradient-to-b from-gray-900 to-gray-800 shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        <h1 className="font-bold text-xl text-white">
          Omah Isun
        </h1>

        <div className="flex items-center gap-6 text-white">

          <a href="/#home" className="hover:text-emerald-400">
            Home
          </a>

          <a href="/#about" className="hover:text-emerald-400">
            About
          </a>

          <a href="/#rooms" className="hover:text-emerald-400">
            Rooms
          </a>

          <a href="/#gallery" className="hover:text-emerald-400">
            Gallery
          </a>

          <a href="/#news" className="hover:text-emerald-400">
            News
          </a>

          <a href="/#contact" className="hover:text-emerald-400">
            Contact
          </a>

          {!isLogin ? (
            <Link
              to="/admin/login"
              className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg"
            >
              Login
            </Link>
          ) : (
            <>
              <Link
                to="/admin/dashboard"
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
