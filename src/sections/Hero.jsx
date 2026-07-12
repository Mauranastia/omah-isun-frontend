export default function Hero() {
  return (
    <div
      id="home"
      className="h-screen bg-[url('/images/villa.png')] bg-cover bg-center relative"
    >
      
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>

      {/* CONTENT */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-white text-center px-4">
        
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
          Omah Isun
        </h1>

        <p className="text-lg md:text-xl mb-8 max-w-xl">
          Penginapan nyaman dengan suasana hangat dan alami, 
          cocok untuk liburan dan melepas penat
        </p>

        {/* BUTTONS */}
        <div className="flex gap-4 flex-wrap justify-center">
          
          <a
            href="https://wa.me/6281333385305"
            target="_blank"
            className="bg-emerald-500 hover:bg-emerald-600 px-6 py-3 rounded-lg transition shadow-lg"
          >
            Hubungi Kami
          </a>

          <a
            href="#rooms"
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
          >
            Lihat Kamar
          </a>

        </div>

      </div>
    </div>
  );
}