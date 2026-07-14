import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function LoginAdmin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://omah-isun-backend-production.up.railway.app/api/auth/login",
        form
      );

      // Simpan token
      localStorage.setItem("token", res.data.token);

      // Simpan data admin
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert("Login berhasil");

      window.location.href = "/admin/dashboard";
    } catch (error) {
      alert(
        error.response?.data?.message || "Email atau password salah"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-100 to-amber-100">

      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-emerald-600 mb-2">
          Omah Isun
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Login Admin
        </p>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="block mb-2 font-semibold">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              placeholder="Masukkan email"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              placeholder="Masukkan password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
}