
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function News() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    getNews();
  }, []);

  const getNews = async () => {
    try {
      const res = await axios.get(
        "https://omah-isun-backend-production.up.railway.app/api/news"
      );
      setNews(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Mengatur alamat gambar Cloudinary dan gambar lama
  const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http")) {
      return image;
    }

    return `https://omah-isun-backend-production.up.railway.app/uploads/${image}`;
  };

  const upcomingNews = news.filter(
    (item) => item.category === "berita"
  );

  const completedEvents = news.filter(
    (item) => item.category === "pemberitahuan"
  );

  return (
    <div
      id="news"
      className="py-24 px-6 bg-gradient-to-b from-emerald-100 to-amber-100"
    >
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold">
          Berita & Pemberitahuan
        </h2>

        <p className="text-gray-700 mt-2">
          Informasi terbaru kegiatan di Omah Isun
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

        {/* BERITA */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-emerald-700">
            Berita Acara Mendatang
          </h3>

          <div className="space-y-6">
            {upcomingNews.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.id}`}
                className="block bg-white p-6 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-xl transition"
              >
                {item.image && (
                  <img
                    src={getImageUrl(item.image)}
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                )}

                <p className="text-sm text-emerald-600 font-semibold mb-2">
                  {new Date(item.date).toLocaleDateString("id-ID")}
                </p>

                <h4 className="text-xl font-bold mb-2">
                  {item.title}
                </h4>

                <p className="text-gray-600">
                  {item.description}
                </p>

                <p className="mt-3 text-emerald-600 font-semibold">
                  Baca Selengkapnya →
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* PEMBERITAHUAN */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-amber-700">
            Pemberitahuan Kegiatan
          </h3>

          <div className="space-y-6">
            {completedEvents.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.id}`}
                className="block bg-white p-6 rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-xl transition"
              >
                {item.image && (
                  <img
                    src={getImageUrl(item.image)}
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                )}

                <p className="text-sm text-amber-600 font-semibold mb-2">
                  {new Date(item.date).toLocaleDateString("id-ID")}
                </p>

                <h4 className="text-xl font-bold mb-2">
                  {item.title}
                </h4>

                <p className="text-gray-600">
                  {item.description}
                </p>

                <p className="mt-3 text-amber-600 font-semibold">
                  Lihat Detail →
                </p>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
