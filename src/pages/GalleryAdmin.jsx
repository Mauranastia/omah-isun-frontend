import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../admin/Sidebar";
import Header from "../admin/Header";

export default function GalleryAdmin() {
  const [gallery, setGallery] = useState([]);

  const [form, setForm] = useState({
    title: "",
    image: "",
  });

  const [editId, setEditId] = useState(null);

  // ==========================
  // GET DATA
  // ==========================
  const getGallery = async () => {
    try {
      const res = await axios.get("https://omah-isun-backend-production.up.railway.app/api/gallery");
      setGallery(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getGallery();
  }, []);

  // ==========================
  // HANDLE INPUT
  // ==========================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // TAMBAH GALERI
  // ==========================
  const addGallery = async () => {
    try {
      await axios.post("https://omah-isun-backend-production.up.railway.app/api/gallery", form);

      alert("Galeri berhasil ditambahkan");

      setForm({
        title: "",
        image: "",
      });

      getGallery();
    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // EDIT
  // ==========================
  const editGallery = (item) => {
    setForm({
      title: item.title,
      image: item.image,
    });

    setEditId(item.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================
  // UPDATE
  // ==========================
  const updateGallery = async () => {
    try {
      await axios.put(
        `https://omah-isun-backend-production.up.railway.app/api/gallery/${editId}`,
        form
      );

      alert("Galeri berhasil diperbarui");

      setEditId(null);

      setForm({
        title: "",
        image: "",
      });

      getGallery();
    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // DELETE
  // ==========================
  const deleteGallery = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus gambar?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `https://omah-isun-backend-production.up.railway.app/api/gallery/${id}`
      );

      alert("Galeri berhasil dihapus");

      getGallery();
    } catch (error) {
      console.log(error);
    }
  };

  // ==========================
  // BATAL EDIT
  // ==========================
  const cancelEdit = () => {
    setEditId(null);

    setForm({
      title: "",
      image: "",
    });
  };
    return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header />

        <div className="p-8">

          <h2 className="text-3xl font-bold mb-6">
            Kelola Galeri
          </h2>

          {/* FORM */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

            <h3 className="text-xl font-semibold mb-5">
              {editId ? "Edit Galeri" : "Tambah Galeri"}
            </h3>

            <div className="grid gap-4">

              <input
                type="text"
                name="title"
                placeholder="Judul Foto"
                value={form.title}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <input
                type="text"
                name="image"
                placeholder="Nama File Gambar (contoh: gallery1.jpg)"
                value={form.image}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              {/* Preview */}
              {form.image && (
                <div>

                  <p className="font-semibold mb-2">
                    Preview
                  </p>

                  <img
                    src={`/images/${form.image}`}
                    alt="Preview"
                    className="w-60 h-40 object-cover rounded-lg border"
                  />

                </div>
              )}

              <div className="flex gap-3">

                <button
                  onClick={editId ? updateGallery : addGallery}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg"
                >
                  {editId ? "Update Galeri" : "Simpan Galeri"}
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
                  <th>Judul</th>
                  <th>Aksi</th>

                </tr>

              </thead>

              <tbody>

                {gallery.map((item, index) => (

                  <tr
                    key={item.id}
                    className="border-b text-center hover:bg-gray-50"
                  >

                    <td className="p-4">
                      {index + 1}
                    </td>

                    <td>

                      <img
                        src={`/images/${item.image}`}
                        alt={item.title}
                        className="w-28 h-20 object-cover rounded mx-auto"
                      />

                    </td>

                    <td className="font-medium">
                      {item.title}
                    </td>

                    <td>

                      <div className="flex justify-center gap-2">

                        <button
                          onClick={() => editGallery(item)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteGallery(item.id)}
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