
import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../admin/Sidebar";
import Header from "../admin/Header";

const API_URL = "https://omah-isun-backend-production.up.railway.app/api";

const initialForm = {
  name: "",
  capacity: "",
  description: "",
  facilities: "",
  price: "",
  image: null,
};

export default function RoomsAdmin() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);

  // GET DATA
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
    getRooms();
  }, []);

  // INPUT FORM
  const handleChange = (e) => {
    if (e.target.type === "file") {
      setForm({
        ...form,
        image: e.target.files[0] || null,
      });
    } else {
      setForm({
        ...form,
        [e.target.name]: e.target.value,
      });
    }
  };

  // TAMBAH KAMAR
  const addRoom = async () => {
    try {
      if (!form.name || !form.price || Number(form.price) <= 0) {
        alert("Nama kamar dan harga per malam wajib diisi dengan benar");
        return;
      }

      if (!form.image) {
        alert("Silakan pilih gambar kamar");
        return;
      }

      const data = new FormData();

      data.append("name", form.name);
      data.append("capacity", form.capacity);
      data.append("description", form.description);
      data.append("facilities", form.facilities);
      data.append("price", form.price);
      data.append("image", form.image);

      await axios.post(`${API_URL}/rooms`, data);

      alert("Kamar berhasil ditambahkan");

      setForm({ ...initialForm });
      getRooms();
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Gagal menambahkan kamar");
    }
  };

  // EDIT KAMAR
  const editRoom = (room) => {
    setForm({
      name: room.name || "",
      capacity: room.capacity || "",
      description: room.description || "",
      facilities: room.facilities || "",
      price: room.price ?? "",
      image: null,
    });

    setEditId(room.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // UPDATE KAMAR
  const updateRoom = async () => {
    try {
      if (!form.name || !form.price || Number(form.price) <= 0) {
        alert("Nama kamar dan harga per malam wajib diisi dengan benar");
        return;
      }

      const data = new FormData();

      data.append("name", form.name);
      data.append("capacity", form.capacity);
      data.append("description", form.description);
      data.append("facilities", form.facilities);
      data.append("price", form.price);

      if (form.image) {
        data.append("image", form.image);
      }

      await axios.put(`${API_URL}/rooms/${editId}`, data);

      alert("Kamar berhasil diubah");

      setForm({ ...initialForm });
      setEditId(null);
      getRooms();
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Gagal mengubah kamar");
    }
  };

  // DELETE KAMAR
  const deleteRoom = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus kamar?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/rooms/${id}`);

      alert("Kamar berhasil dihapus");
      getRooms();
    } catch (error) {
      console.log(error);
      alert("Gagal menghapus kamar");
    }
  };

  // BATAL EDIT
  const cancelEdit = () => {
    setEditId(null);
    setForm({ ...initialForm });
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header />

        <div className="p-8">
          <h2 className="text-3xl font-bold mb-6">
            Kelola Kamar
          </h2>

          {/* FORM KAMAR */}
          <div className="bg-white rounded-xl shadow p-6 mb-8">
            <h3 className="text-xl font-semibold mb-5">
              {editId ? "Edit Kamar" : "Tambah Kamar"}
            </h3>

            <div className="grid gap-4">
              <input
                type="text"
                name="name"
                placeholder="Nama Kamar"
                value={form.name}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <input
                type="text"
                name="capacity"
                placeholder="Kapasitas (contoh: 2 Orang)"
                value={form.capacity}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <input
                type="number"
                name="price"
                placeholder="Harga per malam (contoh: 350000)"
                value={form.price}
                onChange={handleChange}
                min="1"
                className="border rounded-lg p-3"
              />

              <textarea
                name="description"
                placeholder="Deskripsi"
                value={form.description}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <textarea
                name="facilities"
                placeholder="Fasilitas (pisahkan dengan koma, contoh: AC, WiFi, TV, Kamar Mandi Dalam)"
                value={form.facilities}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <div>
                <label className="block mb-2 text-gray-700">
                  Gambar Kamar
                </label>

                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  className="border rounded-lg p-3 w-full"
                />

                {editId && (
                  <p className="text-sm text-gray-500 mt-2">
                    Kosongkan jika tidak ingin mengganti gambar.
                  </p>
                )}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={editId ? updateRoom : addRoom}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg"
                >
                  {editId ? "Update Kamar" : "Simpan Kamar"}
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
          </div>

          {/* TABEL KAMAR */}
          <div className="bg-white rounded-xl shadow overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="bg-emerald-600 text-white">
                <tr>
                  <th className="p-4">No</th>
                  <th>Gambar</th>
                  <th>Nama</th>
                  <th>Kapasitas</th>
                  <th>Harga per Malam</th>
                  <th>Deskripsi</th>
                  <th>Fasilitas</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {rooms.length > 0 ? (
                  rooms.map((room, index) => (
                    <tr
                      key={room.id}
                      className="border-b text-center hover:bg-gray-50"
                    >
                      <td className="p-4">{index + 1}</td>

                      <td>
                        <img
                          src={
                            room.image?.startsWith("http")
                              ? room.image
                              : `https://omah-isun-backend-production.up.railway.app/uploads/${room.image}`
                          }
                          alt={room.name}
                          className="w-24 h-16 object-cover rounded mx-auto"
                        />
                      </td>

                      <td>{room.name}</td>
                      <td>{room.capacity}</td>

                      <td className="font-semibold text-emerald-700">
                        Rp {Number(room.price || 0).toLocaleString("id-ID")}
                      </td>

                      <td className="px-4">
                        {room.description}
                      </td>

                      <td className="px-4">
                        {room.facilities}
                      </td>

                      <td>
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => editRoom(room)}
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => deleteRoom(room.id)}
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
                      colSpan="8"
                      className="text-center p-6 text-gray-500"
                    >
                      Belum ada data kamar.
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
