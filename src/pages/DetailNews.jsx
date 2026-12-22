import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function DetailNews() {
  const { id } = useParams();

  const [news, setNews] = useState(null);

  useEffect(() => {
    getNews();
  }, [id]);

  const getNews = async () => {
    try {
      const res = await axios.get(
        `https://omah-isun-backend-production.up.railway.app/api/news/${id}`
      );

      setNews(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!news) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          Memuat Berita...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-emerald-100 py-24 px-6">

      <div className="max-w-5xl mx-auto">

        <div className="bg-white rounded-2xl overflow-hidden shadow-xl">

          <img
            src={
              news.image?.startsWith("http")
                ? news.image
                : `https://omah-isun-backend-production.up.railway.app/uploads/${news.image}`
            }
            alt={news.title}
            className="w-full h-[300px] md:h-[500px] object-cover"
          />

          <div className="p-8">

            <p className="text-emerald-600 font-semibold mb-3">
              {new Date(news.date).toLocaleDateString("id-ID")}
            </p>

            <h1 className="text-4xl font-bold mb-6">
              {news.title}
            </h1>

            <div className="w-24 h-1 bg-emerald-500 mb-8"></div>

            <div className="space-y-5 text-gray-700 leading-8 text-justify">

              {news.content
                .split("\n")
                .filter((item) => item.trim() !== "")
                .map((paragraph, index) => (
                  <p key={index}>
                    {paragraph}
                  </p>
                ))}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}