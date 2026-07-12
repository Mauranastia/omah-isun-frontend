import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function DetailRoom() {
  const { id } = useParams();

  const [room, setRoom] = useState(null);

  useEffect(() => {
    getRoom();
  }, []);

  const getRoom = async () => {
    try {
      const res = await axios.get(
        `https://omah-isun-backend-production.up.railway.app/api/rooms/${id}`
      );

      setRoom(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-emerald-100 py-24 px-6">

      <div className="max-w-5xl mx-auto">

        <div className="bg-white rounded-2xl overflow-hidden shadow-xl">

          <img
            src={`https://omah-isun-backend-production.up.railway.app/uploads/${room.image}`}
            alt={room.name}
            className="w-full h-[500px] object-cover"
          />

          <div className="p-8">

            <h1 className="text-4xl font-bold mb-4">
              {room.name}
            </h1>

            <p className="text-gray-600 mb-6">
              Kapasitas : {room.capacity}
            </p>

            <h2 className="text-2xl font-semibold mb-3">
              Deskripsi
            </h2>

            <p className="text-gray-700 mb-8">
              {room.description}
            </p>

            <h2 className="text-2xl font-semibold mb-3">
              Fasilitas
            </h2>

            <ul className="list-disc pl-6">

              {room.facilities
                .split(",")
                .map((item, index) => (
                  <li key={index}>{item}</li>
              ))}

            </ul>

          </div>

        </div>

      </div>

    </div>
  );
}