import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../admin/Sidebar";
import Header from "../admin/Header";

export default function FinanceAdmin() {
  const [finance, setFinance] = useState([]);

  const [form, setForm] = useState({
    guest_name: "",
    room: "",
    check_in: "",
    check_out: "",
    total: "",
  });

  const [editId, setEditId] = useState(null);

  // ============================
  // GET DATA
  // ============================

  const getFinance = async () => {
    try {
      const res = await axios.get("https://omah-isun-backend-production.up.railway.app/api/finance");
      setFinance(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getFinance();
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
  // TAMBAH
  // ============================

  const addFinance = async () => {
    try {
      await axios.post(
        "https://omah-isun-backend-production.up.railway.app/api/finance",
        form
      );

      alert("Transaksi berhasil ditambahkan");

      setForm({
        guest_name: "",
        room: "",
        check_in: "",
        check_out: "",
        total: "",
      });

      getFinance();
    } catch (error) {
      console.log(error);
    }
  };

  // ============================
  // EDIT
  // ============================

  const editFinance = (item) => {
    setEditId(item.id);

    setForm({
      guest_name: item.guest_name,
      room: item.room,
      check_in: item.check_in?.substring(0, 10),
      check_out: item.check_out?.substring(0, 10),
      total: item.total,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ============================
  // UPDATE
  // ============================

  const updateFinance = async () => {
    try {
      await axios.put(
        `https://omah-isun-backend-production.up.railway.app/api/finance/${editId}`,
        form
      );

      alert("Transaksi berhasil diubah");

      setEditId(null);

      setForm({
        guest_name: "",
        room: "",
        check_in: "",
        check_out: "",
        total: "",
      });

      getFinance();
    } catch (error) {
      console.log(error);
    }
  };

  // ============================
  // DELETE
  // ============================

  const deleteFinance = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus transaksi?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `https://omah-isun-backend-production.up.railway.app/api/finance/${id}`
      );

      alert("Transaksi berhasil dihapus");

      getFinance();
    } catch (error) {
      console.log(error);
    }
  };

  // ============================
  // CANCEL
  // ============================

  const cancelEdit = () => {
    setEditId(null);

    setForm({
      guest_name: "",
      room: "",
      check_in: "",
      check_out: "",
      total: "",
    });
  };

  // ============================
  // TOTAL PEMASUKAN
  // ============================

  const totalIncome = finance.reduce(
    (sum, item) => sum + Number(item.total),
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

          {/* CARD TOTAL */}

          <div className="bg-emerald-600 text-white rounded-xl shadow p-6 mb-8">

            <h3 className="text-xl font-semibold">
              Total Pemasukan
            </h3>

            <p className="text-4xl font-bold mt-3">
              Rp {totalIncome.toLocaleString("id-ID")}
            </p>

          </div>

          {/* FORM */}

          <div className="bg-white rounded-xl shadow p-6 mb-8">

            <h3 className="text-xl font-semibold mb-5">

              {editId
                ? "Edit Transaksi"
                : "Tambah Transaksi"}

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

              <input
                type="text"
                name="room"
                placeholder="Nama / Nomor Kamar"
                value={form.room}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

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
                {editId
                  ? "Update Transaksi"
                  : "Simpan Transaksi"}
              </button>

              {editId && (
                <button
                  onClick={cancelEdit}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg"
                >
                  Batal
                </button>
              )}

            </div>

          </div>

          {/* TABLE */}

          <div className="bg-white rounded-xl shadow overflow-hidden">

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

                {finance.map((item, index) => (

                  <tr
                    key={item.id}
                    className="border-b text-center hover:bg-gray-50"
                  >

                    <td className="p-4">
                      {index + 1}
                    </td>

                    <td>{item.guest_name}</td>

                    <td>{item.room}</td>

                    <td>{item.check_in?.substring(0,10)}</td>

                    <td>{item.check_out?.substring(0,10)}</td>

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

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}