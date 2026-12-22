import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../admin/Sidebar";
import Header from "../admin/Header";

export default function Dashboard() {

  const [rooms, setRooms] = useState(0);
  const [news, setNews] = useState(0);
  const [gallery, setGallery] = useState(0);
  const [income, setIncome] = useState(0);

  const [reservations, setReservations] = useState([]);
  const [reservationStats, setReservationStats] = useState({
    pending: 0,
    confirmed: 0,
    checked_in: 0,
    checked_out: 0,
    cancelled: 0,
  });

  useEffect(() => {
    getDashboard();
  }, []);

  const getDashboard = async () => {
    try {

      const roomRes = await axios.get("https://omah-isun-backend-production.up.railway.app/api/rooms");
      setRooms(roomRes.data.length);

      const newsRes = await axios.get("https://omah-isun-backend-production.up.railway.app/api/news");
      setNews(newsRes.data.length);

      const galleryRes = await axios.get("https://omah-isun-backend-production.up.railway.app/api/gallery");
      setGallery(galleryRes.data.length);

      const financeRes = await axios.get("https://omah-isun-backend-production.up.railway.app/api/finance");

      const total = financeRes.data.reduce(
        (sum, item) => sum + Number(item.total),
        0
      );

      setIncome(total);

      const reservationRes = await axios.get(
      "https://omah-isun-backend-production.up.railway.app/api/reservations"
    );

    const reservationData = reservationRes.data;
    console.log("Data reservasi Dashboard:", reservationRes.data);
    setReservations(reservationData);

    setReservationStats({
      pending: reservationData.filter((item) => item.status === "pending").length,
      confirmed: reservationData.filter((item) => item.status === "confirmed").length,
      checked_in: reservationData.filter((item) => item.status === "checked_in").length,
      checked_out: reservationData.filter((item) => item.status === "checked_out").length,
      cancelled: reservationData.filter((item) => item.status === "cancelled").length,
    });

    } catch (err) {
      console.log(err);
    }
  };

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-gradient-to-br from-emerald-50 to-amber-50 min-h-screen">

        <Header />

        <div className="p-8">

          <h2 className="text-3xl font-bold mb-8 text-gray-800">
            Dashboard Admin
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-emerald-500">
              <h2 className="text-lg font-semibold text-gray-600">
                Total Kamar
              </h2>

              <p className="text-4xl mt-3 font-bold text-emerald-600">
                {rooms}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
              <h2 className="text-lg font-semibold text-gray-600">
                Berita
              </h2>

              <p className="text-4xl mt-3 font-bold text-blue-600">
                {news}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-pink-500">
              <h2 className="text-lg font-semibold text-gray-600">
                Galeri
              </h2>

              <p className="text-4xl mt-3 font-bold text-pink-600">
                {gallery}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
              <h2 className="text-lg font-semibold text-gray-600">
                Total Pemasukan
              </h2>

              <p className="text-2xl mt-3 font-bold text-orange-500">
                Rp {income.toLocaleString("id-ID")}
              </p>
            
            </div>
          </div>

            {/* Ringkasan Reservasi */}
            <div className="mt-10">

              <h2 className="text-2xl font-bold mb-6 text-gray-800">
                Ringkasan Reservasi
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">

                <div className="bg-white rounded-xl shadow p-5 border-l-4 min-w-0 border-gray-500">
                  <h3 className="text-sm font-semibold text-gray-600">
                    Total Reservasi
                  </h3>
                  <p className="text-3xl font-bold mt-3 text-gray-700">
                    {reservations.length}
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow p-5 border-l-4 min-w-0 border-yellow-500">
                  <h3 className="text-sm font-semibold text-gray-600">
                    Pending
                  </h3>
                  <p className="text-3xl font-bold mt-3 text-yellow-600">
                    {reservationStats.pending}
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow p-5 border-l-4 min-w-0 border-blue-500">
                  <h3 className="text-sm font-semibold text-gray-600">
                    Confirmed
                  </h3>
                  <p className="text-3xl font-bold mt-3 text-blue-600">
                    {reservationStats.confirmed}
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow p-5 border-l-4 min-w-0 border-green-500">
                  <h3 className="text-sm font-semibold text-gray-600">
                    Checked In
                  </h3>
                  <p className="text-3xl font-bold mt-3 text-green-600">
                    {reservationStats.checked_in}
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow p-5 border-l-4 min-w-0 border-purple-500">
                  <h3 className="text-sm font-semibold text-gray-600">
                    Checked Out
                  </h3>
                  <p className="text-3xl font-bold mt-3 text-purple-600">
                    {reservationStats.checked_out}
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow p-5 border-l-4 min-w-0 border-red-500">
                  <h3 className="text-sm font-semibold text-gray-600">
                    Cancelled
                  </h3>
                  <p className="text-3xl font-bold mt-3 text-red-600">
                    {reservationStats.cancelled}
                  </p>
                </div>


            </div>

          </div>

        </div>

      </div>

    </div>
  );
}