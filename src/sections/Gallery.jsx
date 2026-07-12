import { useEffect, useState } from "react";
import axios from "axios";

export default function Gallery() {
  const [gallery, setGallery] = useState([]);

  useEffect(() => {
    getGallery();
  }, []);

  const getGallery = async () => {
    try {
      const res = await axios.get("https://omah-isun-backend-production.up.railway.app/api/gallery");
      setGallery(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      id="gallery"
      className="py-24 px-6 bg-gradient-to-b from-amber-100 to-emerald-100"
    >
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">Galeri</h2>
        <p className="text-gray-700">
          Lihat suasana nyaman di Omah Isun
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {gallery.map((item) => (
          <div
            key={item.id}
            className="relative group overflow-hidden rounded-xl shadow-lg"
          >
            {/* Image */}
            <img
              src={`https://omah-isun-backend-production.up.railway.app/uploads/${item.image}`}
              alt={item.title}
              className="w-full h-44 md:h-64 object-cover transition duration-500 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300"></div>

            {/* Text Hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
              <p className="text-white text-lg font-semibold text-center px-2">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Jika data kosong */}
      {gallery.length === 0 && (
        <div className="text-center mt-10 text-gray-500">
          Belum ada galeri.
        </div>
      )}
    </div>
  );
}