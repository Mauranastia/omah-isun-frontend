import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../admin/Sidebar";
import Header from "../admin/Header";

export default function NewsAdmin() {
  const [news, setNews] = useState([]);

  const [form, setForm] = useState({
  title: "",
  date: "",
  description: "",
  content: "",
  category: "berita",
});

const [imageFile, setImageFile] = useState(null);

  const [editId, setEditId] = useState(null);
 
  // ==========================
  // GET DATA
  // ==========================
  const getNews = async () => {
    try {
      const res = await axios.get("https://omah-isun-backend-production.up.railway.app/api/news");
      setNews(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getNews();
  }, []);

  // ==========================
  // HANDLE INPUT
  // ==========================
  const handleChange = (e) => {
  if (e.target.name === "image") {
    setImageFile(e.target.files[0]);
  } else {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }
};
  // ==========================
  // TAMBAH BERITA
  // ==========================
  const addNews = async () => {
  try {
    const data = new FormData();

    data.append("title", form.title);
    data.append("date", form.date);
    data.append("description", form.description);
    data.append("content", form.content);
    data.append("category", form.category);

    if (imageFile) {
      data.append("image", imageFile);
    }

    await axios.post(
      "https://omah-isun-backend-production.up.railway.app/api/news",
      data
    );

    alert("Berita berhasil ditambahkan");

    setForm({
      title: "",
      date: "",
      description: "",
      content: "",
      category: "berita",
    });

setImageFile(null);

document.querySelector('input[name="image"]').value = "";

    setImageFile(null);

    getNews();
  } catch (error) {
    console.log(error);
  }
};
  // ==========================
  // EDIT
  // ==========================
  const editNews = (item) => {
  setForm({
    title: item.title,
    date: item.date?.split("T")[0] || item.date,
    description: item.description,
    content: item.content,
    category: item.category,
  });

  setImageFile(null);
  setEditId(item.id);

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

  // ==========================
  // UPDATE
  // ==========================
  const updateNews = async () => {
  try {
    const data = new FormData();

    data.append("title", form.title);
    data.append("date", form.date);
    data.append("description", form.description);
    data.append("content", form.content);
    data.append("category", form.category);

    if (imageFile) {
      data.append("image", imageFile);
    }

    await axios.put(
      `https://omah-isun-backend-production.up.railway.app/api/news/${editId}`,
      data
    );

    alert("Berita berhasil diperbarui");

    setEditId(null);

    setForm({
      title: "",
      date: "",
      description: "",
      content: "",
      category: "berita",
    });

    setImageFile(null);
    document.querySelector('input[name="image"]').value = "";

    getNews();
  } catch (error) {
    console.log(error);
  }
};

  // ==========================
  // DELETE
  // ==========================
  const deleteNews = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus berita?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`https://omah-isun-backend-production.up.railway.app/api/news/${id}`);

      alert("Berita berhasil dihapus");

      getNews();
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
    date: "",
    description: "",
    content: "",
    category: "berita",
  });

  setImageFile(null);
};

    return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header />

        <div className="p-8">

          <h2 className="text-3xl font-bold mb-6">
            Kelola Berita
          </h2>

          {/* FORM */}
          <div className="bg-white rounded-xl shadow p-6 mb-8">

            <h3 className="text-xl font-semibold mb-5">
              {editId ? "Edit Berita" : "Tambah Berita"}
            </h3>

            <div className="grid gap-4">

              <input
                type="text"
                name="title"
                placeholder="Judul Berita"
                value={form.title}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />

              <textarea
                name="description"
                placeholder="Deskripsi Singkat"
                value={form.description}
                onChange={handleChange}
                rows={3}
                className="border rounded-lg p-3"
              />

              <textarea
                name="content"
                placeholder="Isi Berita"
                value={form.content}
                onChange={handleChange}
                rows={8}
                className="border rounded-lg p-3"
              />

              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="border rounded-lg p-3"
              />
              {imageFile ? (
                <img
                  src={URL.createObjectURL(imageFile)}
                  alt="Preview"
                  className="w-60 rounded-lg mt-2"
                />
              ) : (
                editId && (
                  <img
                    src={`https://omah-isun-backend-production.up.railway.app/uploads/${news.find(n => n.id === editId)?.image}`}
                    alt="Preview"
                    className="w-60 rounded-lg mt-2"
                  />
                )
              )}

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="border rounded-lg p-3"
              >
                <option value="berita">Berita</option>
                <option value="pemberitahuan">Pemberitahuan</option>
              </select>

              <div className="flex gap-3">

                <button
                  onClick={editId ? updateNews : addNews}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg"
                >
                  {editId ? "Update Berita" : "Simpan Berita"}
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
                  <th>Tanggal</th>
                  <th>Kategori</th>
                  <th>Aksi</th>

                </tr>

              </thead>

              <tbody>

                {news.map((item, index) => (

                  <tr
                    key={item.id}
                    className="border-b text-center hover:bg-gray-50"
                  >

                    <td className="p-4">
                      {index + 1}
                    </td>

                    <td>
                      <img
                        src={`https://omah-isun-backend-production.up.railway.app/uploads/${item.image}`}
                        alt={item.title}
                        className="w-24 h-16 object-cover rounded mx-auto"
                      />
                    </td>

                    <td>{item.title}</td>

                    <td>
                      {new Date(item.date).toLocaleDateString("id-ID")}
                    </td>

                    <td>
                      <span
                        className={`px-3 py-1 rounded-full text-white text-sm ${
                          item.category === "berita"
                            ? "bg-emerald-500"
                            : "bg-amber-500"
                        }`}
                      >
                        {item.category}
                      </span>
                    </td>

                    <td>

                      <div className="flex justify-center gap-2">

                        <button
                          onClick={() => editNews(item)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteNews(item.id)}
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