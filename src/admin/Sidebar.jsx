import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-gray-900 text-white">

      <div className="p-6 text-2xl font-bold border-b border-gray-700">
        Omah Isun
      </div>

      <div className="flex flex-col mt-6">

        <Link
          to="/admin/dashboard"
          className="px-6 py-3 hover:bg-gray-800"
        >
          Dashboard
        </Link>

        <Link
          to="/admin/rooms"
          className="px-6 py-3 hover:bg-gray-800"
        >
          Kelola Kamar
        </Link>

        <Link
          to="/admin/reservations"
          className="px-6 py-3 hover:bg-gray-800"
        >
          Manajemen Reservasi
        </Link>

        <Link
          to="/admin/news"
          className="px-6 py-3 hover:bg-gray-800"
        >
          Kelola Berita
        </Link>

        <Link
          to="/admin/gallery"
          className="px-6 py-3 hover:bg-gray-800"
        >
          Kelola Galeri
        </Link>

        <Link 
          to="/admin/finance"
          className="px-6 py-3 hover:bg-gray-800"
          >
          Manajemen Keuangan
        </Link>
      
      </div>

    </div>
  );
}