
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API_URL = "https://omah-isun-backend-production.up.railway.app/api";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  address: "",
  check_in: "",
  check_out: "",
  payment_method: "tunai",
};

export default function DetailRoom() {
  const { id } = useParams();

  const [room, setRoom] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const getRoom = async () => {
    try {
      const res = await axios.get(`${API_URL}/rooms/${id}`);
      setRoom(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getRoom();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Menghitung jumlah malam
  const getNights = () => {
    if (!form.check_in || !form.check_out) return 0;

    const [yearIn, monthIn, dayIn] = form.check_in.split("-").map(Number);
    const [yearOut, monthOut, dayOut] = form.check_out.split("-").map(Number);

    const checkIn = Date.UTC(yearIn, monthIn - 1, dayIn);
    const checkOut = Date.UTC(yearOut, monthOut - 1, dayOut);

    return Math.round((checkOut - checkIn) / 86400000);
  };

  const nights = getNights();
  const price = Number(room?.price || 0);
  const totalPrice = nights > 0 ? nights * price : 0;

  const today = (() => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  })();

  // Kirim reservasi
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (nights <= 0) {
      alert("Tanggal check-out harus setelah check-in");
      return;
    }

    if (price <= 0) {
      alert("Harga kamar belum tersedia");
      return;
    }

    try {
      setLoading(true);

      const data = {
        name: form.name,
        phone: form.phone,
        email: form.email,
        address: form.address,
        room_id: room.id,
        check_in: form.check_in,
        check_out: form.check_out,
        total_price: totalPrice,
        status: "pending",
        payment_method: form.payment_method,
      };

      await axios.post(`${API_URL}/reservations`, data);

      setConfirmation({
        name: form.name,
        phone: form.phone,
        email: form.email,
        address: form.address,
        room_name: room.name,
        check_in: form.check_in,
        check_out: form.check_out,
        nights: nights,
        total_price: totalPrice,
        payment_method: form.payment_method,
      });

      setForm(initialForm);
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Reservasi gagal dikirim. Silakan coba kembali."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-emerald-100 py-24 px-6">
      <div className="max-w-5xl mx-auto">

        {/* DETAIL KAMAR */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
          <img
            src={
              room.image?.startsWith("http")
                ? room.image
                : `https://omah-isun-backend-production.up.railway.app/uploads/${room.image}`
            }
            alt={room.name}
            className="w-full h-[500px] object-cover"
          />

          <div className="p-8">
            <h1 className="text-4xl font-bold mb-4">
              {room.name}
            </h1>

            <p className="text-gray-600 mb-3">
              Kapasitas: {room.capacity}
            </p>

            <p className="text-emerald-700 font-bold text-xl mb-6">
              Rp {price.toLocaleString("id-ID")} / malam
            </p>

            <h2 className="text-2xl font-semibold mb-3">
              Deskripsi
            </h2>

            <p className="text-gray-700 mb-8">
              {room.description}
            </p>

            <h2 className="text-2xl font-semibold mb-3">
              Fasilitas
            </h2>

            <ul className="list-disc pl-6">
              {(room.facilities || "")
                .split(",")
                .map((item, index) => (
                  <li key={index}>{item.trim()}</li>
                ))}
            </ul>
          </div>
        </div>

        {/* FORM RESERVASI */}
        {/* KONFIRMASI RESERVASI */}
{confirmation && (
  <div className="bg-white rounded-2xl shadow-xl p-8 mt-10">

    <div className="text-center mb-6">
      <div className="text-emerald-600 text-5xl mb-3">
        ✓
      </div>

      <h2 className="text-3xl font-bold text-emerald-700">
        Reservasi Berhasil!
      </h2>

      <p className="text-gray-600 mt-2">
        Pesanan kamu berhasil dikirim.
        Silakan menunggu konfirmasi dari pihak Omah Isun.
      </p>
    </div>

    <div className="bg-emerald-50 rounded-xl p-5 space-y-3">

      <h3 className="font-bold text-xl mb-4">
        Detail Reservasi
      </h3>

      <div className="flex justify-between gap-3">
        <span>Nama Tamu</span>
        <strong>{confirmation.name}</strong>
      </div>

      <div className="flex justify-between gap-3">
        <span>Nomor HP</span>
        <strong>{confirmation.phone}</strong>
      </div>

      <div className="flex justify-between gap-3">
        <span>Email</span>
        <strong className="break-all text-right">
          {confirmation.email}
        </strong>
      </div>

      <div className="flex justify-between gap-3">
        <span>Kamar</span>
        <strong>{confirmation.room_name}</strong>
      </div>

      <div className="flex justify-between gap-3">
        <span>Check-in</span>
        <strong>{confirmation.check_in}</strong>
      </div>

      <div className="flex justify-between gap-3">
        <span>Check-out</span>
        <strong>{confirmation.check_out}</strong>
      </div>

      <div className="flex justify-between gap-3">
        <span>Jumlah Malam</span>
        <strong>{confirmation.nights} malam</strong>
      </div>

      <div className="flex justify-between gap-3">
        <span>Metode Pembayaran</span>
        <strong>
          {confirmation.payment_method === "transfer"
            ? "Transfer BNI"
            : "Tunai"}
        </strong>
      </div>

      <div className="border-t border-emerald-200 pt-4 flex justify-between font-bold text-lg">
        <span>Total Pembayaran</span>
        <span className="text-emerald-700">
          Rp {confirmation.total_price.toLocaleString("id-ID")}
        </span>
      </div>

    </div>

    <div className="bg-yellow-50 text-yellow-800 rounded-lg p-4 mt-5 text-sm">
      Status reservasi: Menunggu konfirmasi admin.
      Status pembayaran: Belum dibayar sampai pembayaran diterima dan dikonfirmasi.
    </div>

    <button
      onClick={() => setConfirmation(null)}
      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg mt-6"
    >
      Tutup Detail Reservasi
    </button>

  </div>
)}

{/* FORM RESERVASI */}
{!confirmation && (
<div className="bg-white rounded-2xl shadow-xl p-8 mt-10">
          <h2 className="text-3xl font-bold mb-2">
            Form Reservasi
          </h2>

          <p className="text-gray-600 mb-6">
            Silakan isi data berikut untuk melakukan reservasi kamar.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block font-medium mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Masukkan nama lengkap"
                required
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Nomor HP / WhatsApp
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Contoh: 08123456789"
                required
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Masukkan email"
                required
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Alamat
              </label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Masukkan alamat lengkap"
                required
                rows="3"
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block font-medium mb-2">
                  Check-in
                </label>
                <input
                  type="date"
                  name="check_in"
                  value={form.check_in}
                  onChange={handleChange}
                  min={today}
                  required
                  className="w-full border rounded-lg p-3"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Check-out
                </label>
                <input
                  type="date"
                  name="check_out"
                  value={form.check_out}
                  onChange={handleChange}
                  min={form.check_in || today}
                  required
                  className="w-full border rounded-lg p-3"
                />
              </div>
            </div>

            {/* TOTAL HARGA */}
            <div className="bg-emerald-50 rounded-xl p-5">
              <div className="flex justify-between mb-2">
                <span>Harga per malam</span>
                <span>
                  Rp {price.toLocaleString("id-ID")}
                </span>
              </div>

              <div className="flex justify-between mb-3">
                <span>Jumlah malam</span>
                <span>{nights > 0 ? nights : 0} malam</span>
              </div>

              <div className="border-t border-emerald-200 pt-3 flex justify-between font-bold text-lg">
                <span>Total Harga</span>
                <span className="text-emerald-700">
                  Rp {totalPrice.toLocaleString("id-ID")}
                </span>
              </div>
            </div>

            {/* METODE PEMBAYARAN */}
            <div>
              <label className="block font-semibold mb-3">
                Pilih Metode Pembayaran
              </label>

              <select
                name="payment_method"
                value={form.payment_method}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 bg-white"
                required
              >
                <option value="tunai">Tunai</option>
                <option value="transfer">Transfer Bank BNI</option>
              </select>
            </div>

            {/* INFORMASI REKENING */}
            {form.payment_method === "transfer" && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                <h3 className="font-bold text-lg text-blue-900 mb-3">
                  Informasi Transfer Bank BNI
                </h3>

                <p className="text-gray-700 mb-2">
                  Silakan transfer pembayaran ke rekening berikut:
                </p>

                <div className="bg-white rounded-lg p-4 space-y-2">
                  <p>
                    <span className="font-semibold">Bank:</span> BNI
                  </p>

                  <p>
                    <span className="font-semibold">Nomor Rekening:</span>
                  </p>

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-lg tracking-wide">
                      2030191856
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText("2030191856");
                        alert("Nomor rekening berhasil disalin");
                      }}
                      className="text-blue-700 font-semibold text-sm"
                    >
                      Salin
                    </button>
                  </div>

                  <p>
                    <span className="font-semibold">Atas Nama:</span>
                    <br />
                    MAURA NASTIA ADISMARA
                  </p>
                </div>

                <p className="text-sm text-blue-800 mt-3">
                  Status pembayaran akan tercatat sebagai belum dibayar
                  sampai pembayaran diterima dan dikonfirmasi oleh Admin.
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition"
            >
              {loading ? "Mengirim Reservasi..." : "Buat Reservasi"}
            </button>

        </form>
        </div>
)}
      </div>
    </div>
  );
}
