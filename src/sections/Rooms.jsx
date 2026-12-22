import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    getRooms();
  }, []);

  const getRooms = async () => {
    try {
      const res = await axios.get(
  "https://omah-isun-backend-production.up.railway.app/api/rooms"
);
      setRooms(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      id="rooms"
      className="py-24 px-6 bg-gradient-to-b from-emerald-100 to-amber-100"
    >
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">
          Kamar Kami
        </h2>

        <p className="text-gray-700 mt-2">
          Pilihan kamar terbaik untuk kenyamanan Anda
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {rooms.map((room) => (

          <Link
            key={room.id}
            to={`/room/${room.id}`}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:-translate-y-2 transition block"
          >

            <img
              src={
                room.image?.startsWith("http")
                  ? room.image
                  : `https://omah-isun-backend-production.up.railway.app/uploads/${room.image}`
              }
              alt={room.name}
              className="w-full h-56 object-cover"
            />

            <div className="p-5">

              <h3 className="text-xl font-semibold">
                {room.name}
              </h3>

              <p className="text-gray-600 mt-2">
                {room.description}
              </p>

              <p className="text-emerald-600 font-semibold mt-4">
                Lihat Detail →
              </p>

            </div>

          </Link>

        ))}

      </div>
    </div>
  );
}