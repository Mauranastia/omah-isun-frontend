import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../admin/Sidebar";
import Header from "../admin/Header";

export default function RoomsAdmin() {
  const [rooms, setRooms] = useState([]);

  const [form, setForm] = useState({
  name: "",
  capacity: "",
  description: "",
  facilities: "",
  image: null,
  });

  const [editId, setEditId] = useState(null);

  // ========================
  // GET DATA
  // ========================
  const getRooms = async () => {
    try {
      const res = await axios.get("https://omah-isun-backend-production.up.railway.app/api/rooms");
      setRooms(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getRooms();
  }, []);

  // ========================
  // INPUT FORM
  // ========================
  const handleChange = (e) => {

  if (e.target.type === "file") {
    setForm({
      ...form,
      image: e.target.files[0],
    });
  } else {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

};

  // ========================
  // TAMBAH KAMAR
  // ========================
    const addRoom = async () => {
      try {

        const data = new FormData();

        data.append("name", form.name);
        data.append("capacity", form.capacity);
        data.append("description", form.description);
        data.append("facilities", form.facilities);
        data.append("image", form.image);

        await axios.post(
          "https://omah-isun-backend-production.up.railway.app/api/rooms",
          data,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        alert("Kamar berhasil ditambahkan");

        setForm({
          name: "",
          capacity: "",
          description: "",
          facilities: "",
          image: null,
        });

        getRooms();

      } catch (error) {
        console.log(error);
      }
    };

  // ========================
  // EDIT
  // ========================
  const editRoom = (room) => {
    setForm({
        name: room.name,
        capacity: room.capacity,
        description: room.description,
        facilities: room.facilities,
        image: room.image,
      });

    setEditId(room.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ========================
  // UPDATE
  // ========================
    const updateRoom = async () => {
    try {

      const data = new FormData();

      data.append("name", form.name);
      data.append("capacity", form.capacity);
      data.append("description", form.description);
      data.append("facilities", form.facilities);

      if (form.image) {
        data.append("image", form.image);
      }

      await axios.put(
        `https://omah-isun-backend-production.up.railway.app/api/rooms/${editId}`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Kamar berhasil diubah");

      setForm({
        name: "",
        capacity: "",
        description: "",
        facilities: "",
        image: null,
      });

      setEditId(null);

      getRooms();

    } catch (error) {
      console.log(error);
    }
  };
  // ========================
  // DELETE
  // ========================
  const deleteRoom = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus kamar?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `https://omah-isun-backend-production.up.railway.app/api/rooms/${id}`
      );

      alert("Kamar berhasil dihapus");

      getRooms();
    } catch (error) {
      console.log(error);
    }
  };

  // ========================
  // CANCEL EDIT
  // ========================
  const cancelEdit = () => {
    setEditId(null);

    setForm({
      name: "",
      capacity: "",
      description: "",
      facilities: "",
      image: null,
    });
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

          {/* FORM */}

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

              <textarea
                name="description"
                placeholder="Deskripsi"
                value={form.description}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <textarea
                name="facilities"
                placeholder="Fasilitas (pisahkan dengan koma, contoh: AC,WiFi,TV,Kamar Mandi Dalam)"
                value={form.facilities}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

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

          {/* TABLE */}

          <div className="bg-white rounded-xl shadow overflow-hidden">

            <table className="w-full">

              <thead className="bg-emerald-600 text-white">
                <tr>
                  <th className="p-4">No</th>
                  <th>Gambar</th>
                  <th>Nama</th>
                  <th>Kapasitas</th>
                  <th>Deskripsi</th>
                  <th>Fasilitas</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>

                {rooms.map((room, index) => (

                  <tr
                    key={room.id}
                    className="border-b text-center hover:bg-gray-50"
                  >

                    <td className="p-4">
                      {index + 1}
                    </td>

                    <td>

                      <img
                        src={`/images/${room.image}`}
                        alt={room.name}
                        className="w-24 h-16 object-cover rounded mx-auto"
                      />

                    </td>

                    <td>{room.name}</td>
                    <td>{room.capacity}</td>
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

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}