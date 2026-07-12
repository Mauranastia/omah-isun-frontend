export default function About() {
  return (
    <div id="about" className="py-24 px-6 bg-gradient-to-b from-amber-100 to-emerald-100">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* TEXT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Tentang Omah Isun
          </h2>

          <p className="text-gray-700 mb-4 leading-relaxed">
            Omah Isun adalah penginapan yang menawarkan kenyamanan seperti rumah sendiri.
            Dengan suasana yang tenang dan alami, tempat ini cocok untuk liburan keluarga,
            staycation, maupun melepas penat dari aktivitas sehari-hari.
          </p>

          <p className="text-gray-700 mb-6 leading-relaxed">
            Kami menyediakan fasilitas lengkap dengan pelayanan terbaik agar pengalaman
            menginap Anda menjadi lebih menyenangkan.
          </p>
        </div>

        {/* IMAGE */}
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src="/images/about.png"
            alt="Omah Isun"
            className="w-full h-full object-cover hover:scale-110 transition duration-500"
          />
        </div>

      </div>
    </div>
  );
}