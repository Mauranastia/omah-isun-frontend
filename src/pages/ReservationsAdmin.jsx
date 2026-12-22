
import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../admin/Sidebar";
import Header from "../admin/Header";

const API_URL = "https://omah-isun-backend-production.up.railway.app/api";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  address: "",
  room_id: "",
  check_in: "",
  check_out: "",
  total_price: "",
  status: "pending",
  payment_method: "tunai",
  payment_status: "belum_dibayar",
  notes: "",
};

export default function ReservationsAdmin() {
  const [reservations, setReservations] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentStatusFilter, setPaymentStatusFilter] = useState("all");

  // Ambil semua reservasi
  const getReservations = async () => {
    try {
      const res = await axios.get(`${API_URL}/reservations`);
      setReservations(res.data);
    } catch (error) {
      console.log(error);
      alert("Gagal mengambil data reservasi");
    }
  };

  // Ambil semua kamar
  const getRooms = async () => {
    try {
      const res = await axios.get(`${API_URL}/rooms`);
      setRooms(res.data);
    } catch (error) {
      console.log(error);
      alert("Gagal mengambil data kamar");
    }
  };

  useEffect(() => {
    getReservations();
    getRooms();
  }, []);

  // Mengubah nilai form
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Reset form
  const resetForm = () => {
    setForm(initialForm);
    setEditId(null);
  };

  // Tambah dan edit reservasi
  const saveReservation = async () => {
    if (
      !form.name ||
      !form.phone ||
      !form.room_id ||
      !form.check_in ||
      !form.check_out ||
      !form.total_price
    ) {
      alert("Mohon lengkapi data wajib reservasi");
      return;
    }

    if (form.check_out <= form.check_in) {
      alert("Tanggal check-out harus setelah check-in");
      return;
    }

    const payload = {
      ...form,
      total_price: Number(form.total_price),
      room_id: Number(form.room_id),
    };

    try {
      if (editId) {
        await axios.put(
          `${API_URL}/reservations/${editId}`,
          payload
        );
        alert("Reservasi berhasil diperbarui");
      } else {
        await axios.post(
          `${API_URL}/reservations`,
          payload
        );
        alert("Reservasi berhasil ditambahkan");
      }

      resetForm();
      getReservations();
    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
          "Gagal menyimpan reservasi. Periksa data dan koneksi backend."
      );
    }
  };

  // Mengisi form ketika edit reservasi
  const editReservation = (reservation) => {
    setForm({
      name: reservation.guest_name || "",
      phone: reservation.guest_phone || "",
      email: reservation.guest_email || "",
      address: reservation.guest_address || "",
      room_id: String(reservation.room_id),
      check_in: String(reservation.check_in).slice(0, 10),
      check_out: String(reservation.check_out).slice(0, 10),
      total_price: reservation.total_price,
      status: reservation.status,
      payment_method: reservation.payment_method || "tunai",
      payment_status: reservation.payment_status || "belum_dibayar",
      notes: reservation.notes || "",
    });

    setEditId(reservation.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Detail reservasi
  const showReservationDetail = (reservation) => {
    setSelectedReservation(reservation);
  };

  // Hapus reservasi
  const deleteReservation = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus reservasi ini?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/reservations/${id}`);
      alert("Reservasi berhasil dihapus");
      getReservations();
    } catch (error) {
      console.log(error);
      alert("Gagal menghapus reservasi");
    }
  };

  // Format tanggal
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  // Format harga
  const formatPrice = (price) => {
    return Number(price).toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    });
  };

  // Filter reservasi berdasarkan status reservasi dan pembayaran
  const filteredReservations = reservations.filter((reservation) => {
    const matchStatus =
      statusFilter === "all" ||
      reservation.status === statusFilter;

    const matchPayment =
      paymentStatusFilter === "all" ||
      reservation.payment_status === paymentStatusFilter;

    return matchStatus && matchPayment;
  });
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header />

        <div className="p-8">
          <h2 className="text-3xl font-bold mb-6">
            Manajemen Reservasi
          </h2>

          {/* FORM RESERVASI */}
          <div className="bg-white rounded-xl shadow p-6 mb-8">
            <h3 className="text-xl font-semibold mb-5">
              {editId ? "Edit Reservasi" : "Tambah Reservasi"}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Nama Tamu"
                value={form.name}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <input
                type="text"
                name="phone"
                placeholder="Nomor Telepon"
                value={form.phone}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <input
                type="email"
                name="email"
                placeholder="Email (opsional)"
                value={form.email}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <input
                type="text"
                name="address"
                placeholder="Alamat Tamu"
                value={form.address}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <select
                name="room_id"
                value={form.room_id}
                onChange={handleChange}
                className="border rounded-lg p-3"
              >
                <option value="">Pilih Kamar</option>
                {rooms.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name}
                  </option>
                ))}
              </select>

              <input
                type="number"
                name="total_price"
                placeholder="Total Harga"
                min="0"
                value={form.total_price}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Check-in
                </label>
                <input
                  type="date"
                  name="check_in"
                  value={form.check_in}
                  onChange={handleChange}
                  className="border rounded-lg p-3 w-full"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Check-out
                </label>
                <input
                  type="date"
                  name="check_out"
                  value={form.check_out}
                  onChange={handleChange}
                  className="border rounded-lg p-3 w-full"
                />
              </div>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="border rounded-lg p-3"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="checked_in">Checked In</option>
                <option value="checked_out">Checked Out</option>
                <option value="cancelled">Cancelled</option>
              </select>

              <select
                name="payment_method"
                value={form.payment_method}
                onChange={handleChange}
                className="border rounded-lg p-3"
              >
                <option value="tunai">Tunai</option>
                <option value="transfer">Transfer</option>
              </select>

              <select
                name="payment_status"
                value={form.payment_status}
                onChange={handleChange}
                className="border rounded-lg p-3"
              >
                <option value="belum_dibayar">Belum Dibayar</option>
                <option value="lunas">Lunas</option>
              </select>

              <textarea
                name="notes"
                placeholder="Catatan reservasi (opsional)"
                value={form.notes}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />
            </div>

            <div className="flex gap-3 mt-5">
              <button
                onClick={saveReservation}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg"
              >
                {editId ? "Update Reservasi" : "Simpan Reservasi"}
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

          {/* TABEL RESERVASI */}
          <div className="bg-white rounded-xl shadow overflow-x-auto p-5">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <label className="font-semibold text-gray-700">
                Filter Status:
              </label>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">Semua Reservasi</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="checked_in">Checked In</option>
                <option value="checked_out">Checked Out</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <label className="font-semibold text-gray-700">
                Filter Pembayaran:
              </label>

              <select
                value={paymentStatusFilter}
                onChange={(e) => setPaymentStatusFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">Semua Pembayaran</option>
                <option value="lunas">Lunas</option>
                <option value="belum_dibayar">Belum Dibayar</option>
              </select>
            </div>

            <table className="w-full min-w-[1300px]">
              <thead className="bg-emerald-600 text-white">
                <tr>
                  <th className="p-4">No</th>
                  <th>Nama Tamu</th>
                  <th>Telepon</th>
                  <th>Kamar</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Total Harga</th>
                  <th>Status Reservasi</th>
                  <th>Metode Pembayaran</th>
                  <th>Status Pembayaran</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredReservations.length === 0 ? (
                  <tr>
                    <td colSpan="11" className="text-center p-6">
                      Belum ada data reservasi
                    </td>
                  </tr>
                ) : (
                  filteredReservations.map((reservation, index) => (
                    <tr
                      key={reservation.id}
                      className="border-b text-center hover:bg-gray-50"
                    >
                      <td className="p-4">{index + 1}</td>
                      <td>{reservation.guest_name}</td>
                      <td>{reservation.guest_phone}</td>
                      <td>{reservation.room_name}</td>
                      <td>{formatDate(reservation.check_in)}</td>
                      <td>{formatDate(reservation.check_out)}</td>
                      <td>{formatPrice(reservation.total_price)}</td>

                      <td>
                        <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-sm">
                          {reservation.status}
                        </span>
                      </td>

                      <td>
                        {reservation.payment_method === "transfer"
                          ? "Transfer"
                          : "Tunai"}
                      </td>

                      <td>
                        <span
                          className={`px-3 py-1 rounded-full text-sm ${
                            reservation.payment_status === "lunas"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {reservation.payment_status === "lunas"
                            ? "Lunas"
                            : "Belum Dibayar"}
                        </span>
                      </td>

                      <td>
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() =>
                              showReservationDetail(reservation)
                            }
                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded"
                          >
                            Detail
                          </button>

                          <button
                            onClick={() => editReservation(reservation)}
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              deleteReservation(reservation.id)
                            }
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded"
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* MODAL DETAIL RESERVASI */}
          {selectedReservation && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-xl font-bold">
                    Detail Reservasi
                  </h3>

                  <button
                    onClick={() => setSelectedReservation(null)}
                    className="text-gray-500 hover:text-red-500 text-2xl"
                  >
                    &times;
                  </button>
                </div>

                <div className="space-y-3 text-sm">
                  <p>
                    <strong>Nama Tamu:</strong>{" "}
                    {selectedReservation.guest_name}
                  </p>
                  <p>
                    <strong>Nomor Telepon:</strong>{" "}
                    {selectedReservation.guest_phone}
                  </p>
                  <p>
                    <strong>Email:</strong>{" "}
                    {selectedReservation.guest_email || "-"}
                  </p>
                  <p>
                    <strong>Alamat:</strong>{" "}
                    {selectedReservation.guest_address || "-"}
                  </p>

                  <hr />

                  <p>
                    <strong>Kamar:</strong>{" "}
                    {selectedReservation.room_name}
                  </p>
                  <p>
                    <strong>Check-in:</strong>{" "}
                    {formatDate(selectedReservation.check_in)}
                  </p>
                  <p>
                    <strong>Check-out:</strong>{" "}
                    {formatDate(selectedReservation.check_out)}
                  </p>
                  <p>
                    <strong>Total Harga:</strong>{" "}
                    {formatPrice(selectedReservation.total_price)}
                  </p>
                  <p>
                    <strong>Status Reservasi:</strong>{" "}
                    {selectedReservation.status}
                  </p>
                  <p>
                    <strong>Metode Pembayaran:</strong>{" "}
                    {selectedReservation.payment_method === "transfer"
                      ? "Transfer"
                      : "Tunai"}
                  </p>
                  <p>
                    <strong>Status Pembayaran:</strong>{" "}
                    {selectedReservation.payment_status === "lunas"
                      ? "Lunas"
                      : "Belum Dibayar"}
                  </p>
                  <p>
                    <strong>Catatan:</strong>{" "}
                    {selectedReservation.notes || "-"}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedReservation(null)}
                  className="mt-6 w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg"
                >
                  Tutup
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
