
import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../admin/Sidebar";
import Header from "../admin/Header";

const API_URL = "https://omah-isun-backend-production.up.railway.app/api";

export default function FinanceAdmin() {
  const [finance, setFinance] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    guest_name: "",
    room: "",
    check_in: "",
    check_out: "",
    total: "",
  });

  // ============================
  // RESET FORM
  // ============================

  const resetForm = () => {
    setForm({
      guest_name: "",
      room: "",
      check_in: "",
      check_out: "",
      total: "",
    });

    setEditId(null);
  };

  // ============================
  // GET DATA KEUANGAN
  // ============================

  const getFinance = async () => {
    try {
      const res = await axios.get(`${API_URL}/finance`);
      setFinance(res.data);
    } catch (error) {
      console.log("Gagal mengambil data keuangan:", error);
    }
  };

  // ============================
  // GET DATA KAMAR
  // ============================

  const getRooms = async () => {
    try {
      const res = await axios.get(`${API_URL}/rooms`);
      setRooms(res.data);
    } catch (error) {
      console.log("Gagal mengambil data kamar:", error);
    }
  };

  useEffect(() => {
    getFinance();
    getRooms();
  }, []);

  // ============================
  // INPUT
  // ============================

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ============================
  // TAMBAH TRANSAKSI
  // ============================

  const addFinance = async () => {
    if (
      !form.guest_name ||
      !form.room ||
      !form.check_in ||
      !form.check_out ||
      !form.total
    ) {
      alert("Semua data harus diisi!");
      return;
    }

    if (Number(form.total) <= 0) {
      alert("Total pembayaran harus lebih dari 0!");
      return;
    }

    try {
      await axios.post(`${API_URL}/finance`, form);

      alert("Transaksi berhasil ditambahkan");

      resetForm();
      getFinance();
    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
        "Gagal menambahkan transaksi"
      );
    }
  };

  // ============================
  // EDIT TRANSAKSI
  // ============================

  const editFinance = (item) => {
    setEditId(item.id);

    setForm({
      guest_name: item.guest_name || "",
      room: item.room || "",
      check_in: item.check_in?.substring(0, 10) || "",
      check_out: item.check_out?.substring(0, 10) || "",
      total: item.total || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ============================
  // UPDATE TRANSAKSI
  // ============================

  const updateFinance = async () => {
    if (
      !form.guest_name ||
      !form.room ||
      !form.check_in ||
      !form.check_out ||
      !form.total
    ) {
      alert("Semua data harus diisi!");
      return;
    }

    if (Number(form.total) <= 0) {
      alert("Total pembayaran harus lebih dari 0!");
      return;
    }

    try {
      await axios.put(
        `${API_URL}/finance/${editId}`,
        form
      );

      alert("Transaksi berhasil diubah");

      resetForm();
      getFinance();
    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
        "Gagal mengubah transaksi"
      );
    }
  };

  // ============================
  // HAPUS TRANSAKSI
  // ============================

  const deleteFinance = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus transaksi?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/finance/${id}`);

      alert("Transaksi berhasil dihapus");

      getFinance();
    } catch (error) {
      console.log(error);
      alert("Gagal menghapus transaksi");
    }
  };

  // ============================
  // TOTAL PEMASUKAN
  // ============================

  const totalIncome = finance.reduce(
    (sum, item) => sum + Number(item.total || 0),
    0
  );

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header />

        <div className="p-8">
          <h2 className="text-3xl font-bold mb-6">
            Manajemen Keuangan
          </h2>

          {/* TOTAL PEMASUKAN */}

          <div className="bg-emerald-600 text-white rounded-xl shadow p-6 mb-8">
            <h3 className="text-xl font-semibold">
              Total Pemasukan
            </h3>

            <p className="text-4xl font-bold mt-3">
              Rp {totalIncome.toLocaleString("id-ID")}
            </p>
          </div>

          {/* FORM TRANSAKSI */}

          <div className="bg-white rounded-xl shadow p-6 mb-8">
            <h3 className="text-xl font-semibold mb-5">
              {editId ? "Edit Transaksi" : "Tambah Transaksi"}
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                name="guest_name"
                placeholder="Nama Penyewa"
                value={form.guest_name}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              {/* PILIH KAMAR */}

              <select
                name="room"
                value={form.room}
                onChange={handleChange}
                className="border rounded-lg p-3"
              >
                <option value="">Pilih Kamar</option>

                {rooms.map((room) => (
                  <option key={room.id} value={room.name}>
                    {room.name}
                  </option>
                ))}
              </select>

              <input
                type="date"
                name="check_in"
                value={form.check_in}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <input
                type="date"
                name="check_out"
                value={form.check_out}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <input
                type="number"
                name="total"
                placeholder="Total Pembayaran"
                value={form.total}
                onChange={handleChange}
                className="border rounded-lg p-3 md:col-span-2"
              />
            </div>

            <div className="flex gap-3 mt-5">
              <button
                onClick={editId ? updateFinance : addFinance}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg"
              >
                {editId ? "Update Transaksi" : "Simpan Transaksi"}
              </button>

              {editId && (
                <button
                  onClick={resetForm}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg"
                >
                  Batal
                </button>
              )}
            </div>
          </div>

          {/* TABEL TRANSAKSI */}

          <div className="bg-white rounded-xl shadow overflow-x-auto">
            <table className="w-full">
              <thead className="bg-emerald-600 text-white">
                <tr>
                  <th className="p-4">No</th>
                  <th>Penyewa</th>
                  <th>Kamar</th>
                  <th>Check In</th>
                  <th>Check Out</th>
                  <th>Total</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {finance.length > 0 ? (
                  finance.map((item, index) => (
                    <tr
                      key={item.id}
                      className="border-b text-center hover:bg-gray-50"
                    >
                      <td className="p-4">{index + 1}</td>
                      <td>{item.guest_name}</td>
                      <td>{item.room}</td>
                      <td>{item.check_in?.substring(0, 10)}</td>
                      <td>{item.check_out?.substring(0, 10)}</td>

                      <td>
                        Rp{" "}
                        {Number(item.total).toLocaleString("id-ID")}
                      </td>

                      <td>
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => editFinance(item)}
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => deleteFinance(item.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center p-6 text-gray-500"
                    >
                      Belum ada transaksi keuangan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
