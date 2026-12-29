export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-800 text-white py-12 px-6">
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        
        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold mb-3">Omah Isun</h2>
          <p className="text-gray-400">
            Penginapan nyaman dengan suasana hangat dan alami di Banyuwangi.
          </p>
        </div>

        {/* MENU */}
        <div>
          <h3 className="font-semibold mb-3">Menu</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#home" className="hover:text-emerald-400">Home</a></li>
            <li><a href="#about" className="hover:text-emerald-400">About</a></li>
            <li><a href="#rooms" className="hover:text-emerald-400">Rooms</a></li>
            <li><a href="#gallery" className="hover:text-emerald-400">Gallery</a></li>
            <li><a href="#news" className="hover:text-emerald-400">News</a></li>
            <li><a href="#contact" className="hover:text-emerald-400">Contact</a></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold mb-3">Kontak</h3>
          <div className="space-y-2 text-gray-400">
            <p>📍 Jl. Nuri No.50a, Pakis, Kec. Banyuwangi, Kabupaten Banyuwangi, Jawa Timur 68418</p>

            <a
              href="https://wa.me/6281333385305"
              target="_blank"
              className="block hover:text-emerald-400"
            >
              📱 081333385305
            </a>

            <a
              href="mailto:kusumagrup02@gmail.com"
              className="block hover:text-emerald-400"
            >
              ✉️ kusumagrup02@gmail.com
            </a>

            <a
              href="https://instagram.com/omah_isun_nang_pakis"
              target="_blank"
              className="block hover:text-pink-400"
            >
              📸 @omah_isun_nang_pakis
            </a>
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-gray-500 mt-10 border-t border-gray-700 pt-6">
        © {new Date().getFullYear()} Omah Isun. All rights reserved.
      </div>

    </footer>
  );
}