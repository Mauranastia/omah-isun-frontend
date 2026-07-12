import { useNavigate } from "react-router-dom";

export default function Header() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/admin/login");
  };

  return (

    <div className="bg-white shadow p-5 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        Dashboard Admin
      </h1>

      <button
        onClick={logout}
        className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
      >
        Logout
      </button>

    </div>
  );
}