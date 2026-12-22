
import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../admin/Sidebar";
import Header from "../admin/Header";

const API_URL =
  "https://omah-isun-backend-production.up.railway.app/api";

const BACKEND_URL =
  "https://omah-isun-backend-production.up.railway.app";

export default function NewsAdmin() {
  const [news, setNews] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  const initialForm = {
    title: "",
    date: "",
    description: "",
    content: "",
    category: "berita",
  };

  const [form, setForm] = useState(initialForm);

  // Mengatur alamat gambar, baik Cloudinary maupun gambar lama
  const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http")) {
      return image;
    }

    return `${BACKEND_URL}/uploads/${image}`;
  };

  // GET DATA BERITA
  const getNews = async () => {
    try {
      const res = await axios.get(`${API_URL}/news`);
      setNews(res.data);
    } catch (error) {
      console.error("Gagal mengambil berita:", error);
      alert("Gagal mengambil data berita.");
    }
  };

  useEffect(() => {
    getNews();
  }, []);

  // INPUT FORM
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setImageFile(files && files.length > 0 ? files[0] : null);
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // RESET FORM
  const resetForm = () => {
    setForm(initialForm);
    setImageFile(null);
    setEditId(null);

    const imageInput = document.querySelector('input[name="image"]');

    if (imageInput) {
      imageInput.value = "";
    }
  };

  // MEMBUAT FORMDATA
  const createFormData = () => {
    const data = new FormData();

    data.append("title", form.title);
    data.append("date", form.date);
    data.append("description", form.description);
    data.append("content", form.content);
    data.append("category", form.category);

    if (imageFile) {
      data.append("image", imageFile);
    }

    return data;
  };

  // TAMBAH BERITA
  const addNews = async () => {
    if (!form.title || !form.date || !form.description || !form.content) {
      alert("Mohon lengkapi semua data berita.");
      return;
    }

    try {
      setLoading(true);

      const data = createFormData();

      await axios.post(`${API_URL}/news`, data);

      alert("Berita berhasil ditambahkan.");

      resetForm();
      await getNews();
    } catch (error) {
      console.error("Gagal menambahkan berita:", error.response?.data || error);
      alert(
        error.response?.data?.message ||
        "Gagal menambahkan berita. Periksa koneksi server."
      );
    } finally {
      setLoading(false);
    }
  };

  // PILIH BERITA UNTUK DIEDIT
  const editNews = (item) => {
    setForm({
      title: item.title || "",
      date: item.date ? item.date.split("T")[0] : "",
      description: item.description || "",
      content: item.content || "",
      category: item.category || "berita",
    });

    setImageFile(null);
    setEditId(item.id);

    const imageInput = document.querySelector('input[name="image"]');

    if (imageInput) {
      imageInput.value = "";
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // UPDATE BERITA
  const updateNews = async () => {
    if (!form.title || !form.date || !form.description || !form.content) {
      alert("Mohon lengkapi semua data berita.");
      return;
    }

    try {
      setLoading(true);

      const data = createFormData();

      await axios.put(`${API_URL}/news/${editId}`, data);

      alert("Berita berhasil diperbarui.");

      resetForm();
      await getNews();
    } catch (error) {
      console.error(
        "Gagal memperbarui berita:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.message ||
        "Gagal memperbarui berita. Periksa log Backend Railway."
      );
    } finally {
      setLoading(false);
    }
  };

  // HAPUS BERITA
  const deleteNews = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus berita?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/news/${id}`);

      alert("Berita berhasil dihapus.");

      await getNews();
    } catch (error) {
      console.error("Gagal menghapus berita:", error.response?.data || error);

      alert(
        error.response?.data?.message ||
        "Gagal menghapus berita."
      );
    }
  };

  // BATAL EDIT
  const cancelEdit = () => {
    resetForm();
  };

  const selectedNews = news.find(
    (item) => String(item.id) === String(editId)
  );

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header />

        <div className="p-8">
          <h2 className="text-3xl font-bold mb-6">
            Kelola Berita
          </h2>

          {/* FORM BERITA */}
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

              <div>
                <label className="block font-medium mb-2">
                  Gambar Berita
                </label>

                <input
                  type="file"
                  name="image"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleChange}
                  className="border rounded-lg p-3 w-full"
                />

                {imageFile ? (
                  <img
                    src={URL.createObjectURL(imageFile)}
                    alt="Preview gambar baru"
                    className="w-60 h-40 object-cover rounded-lg mt-3"
                  />
                ) : (
                  editId && selectedNews?.image && (
                    <img
                      src={getImageUrl(selectedNews.image)}
                      alt="Gambar berita saat ini"
                      className="w-60 h-40 object-cover rounded-lg mt-3"
                    />
                  )
                )}

                {editId && (
                  <p className="text-sm text-gray-500 mt-2">
                    Jika tidak memilih gambar baru, gambar lama akan dipertahankan.
                  </p>
                )}
              </div>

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
                  disabled={loading}
                  className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg"
                >
                  {loading
                    ? "Menyimpan..."
                    : editId
                    ? "Update Berita"
                    : "Simpan Berita"}
                </button>

                {editId && (
                  <button
                    onClick={cancelEdit}
                    disabled={loading}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg"
                  >
                    Batal
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* TABEL BERITA */}
          <div className="bg-white rounded-xl shadow overflow-x-auto">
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
                {news.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-6 text-center">
                      Belum ada berita.
                    </td>
                  </tr>
                ) : (
                  news.map((item, index) => (
                    <tr
                      key={item.id}
                      className="border-b text-center hover:bg-gray-50"
                    >
                      <td className="p-4">{index + 1}</td>

                      <td className="p-3">
                        {item.image ? (
                          <img
                            src={getImageUrl(item.image)}
                            alt={item.title}
                            className="w-24 h-16 object-cover rounded mx-auto"
                          />
                        ) : (
                          <span className="text-gray-400">
                            Tidak ada gambar
                          </span>
                        )}
                      </td>

                      <td>{item.title}</td>

                      <td>
                        {item.date
                          ? new Date(item.date).toLocaleDateString("id-ID")
                          : "-"}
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
                        <div className="flex justify-center gap-2 p-2">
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
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
