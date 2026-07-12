export default function Contact() {
  return (
    <div id="contact" className="py-24 px-6 bg-gradient-to-b from-amber-100 to-emerald-100">
      
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Hubungi Kami</h2>
          <p className="text-gray-700">
            Silakan hubungi kami untuk reservasi dan informasi lebih lanjut
          </p>
        </div>

        {/* CONTACT INFO */}
        <div className="grid md:grid-cols-3 gap-6 text-center mb-12">
          
          {/* WhatsApp */}
          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transition">
            <div className="text-3xl mb-3">📱</div>
            <h3 className="font-semibold">WhatsApp</h3>
            <p className="text-gray-600 mb-3">081333385305</p>
            <a
              href="https://wa.me/6281333385305"
              target="_blank"
              className="text-emerald-600 font-semibold"
            >
              Chat Sekarang
            </a>
          </div>

          {/* Instagram */}
          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transition">
            <div className="text-3xl mb-3">📸</div>
            <h3 className="font-semibold">Instagram</h3>
            <p className="text-gray-600 mb-3">@penginapan_omah_isun</p>
            <a
              href="https://instagram.com/penginapan_omah_isun"
              target="_blank"
              className="text-pink-500 font-semibold"
            >
              Kunjungi
            </a>
          </div>
          {/* Email */}
          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transition">
            <div className="text-3xl mb-3">✉️</div>
            <h3 className="font-semibold">Email</h3>
            <p className="text-gray-600 mb-3">kusumagrup02@gmail.com</p>
            <a
              href="mailto:kusumagrup02@gmail.com"
              className="text-blue-500 font-semibold"
            >
              Kirim Email
            </a>
          </div>

        </div>

        {/* MAPS */}
        <div className="w-full h-[350px] rounded-xl overflow-hidden shadow-lg">
          <iframe
            className="w-full h-full"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.5973027135437!2d114.35427477293044!3d-8.243184991790041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd15b005370df1d%3A0x6e58943f92bfcc41!2sPENGINAPAN%20OMAH%20ISUN!5e0!3m2!1sen!2sid!4v1777612678498!5m2!1sen!2sid"
            loading="lazy"
          />
        </div>

      </div>

    </div>
  );
}