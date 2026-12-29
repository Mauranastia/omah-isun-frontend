
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  const goToSection = (section) => {
    navigate("/", { state: { scrollTo: section } });
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="bg-white shadow px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-emerald-600">
        Omah Isun
      </h1>

      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-emerald-600 font-medium">
          Home
        </Link>

        <button onClick={() => goToSection("about")}>About</button>
        <button onClick={() => goToSection("rooms")}>Rooms</button>
        <button onClick={() => goToSection("gallery")}>Gallery</button>
        <button onClick={() => goToSection("news")}>News</button>
        <button onClick={() => goToSection("contact")}>Contact</button>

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
