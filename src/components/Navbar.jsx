import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 w-full z-50 transition duration-300 ${
        scrolled
          ? "bg-gradient-to-b from-gray-900 to-gray-800 shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        
        {/* LOGO */}
        <h1 className="font-bold text-xl text-white">
          Omah Isun
        </h1>

        {/* MENU */}
        <div className="space-x-6 text-white">
          <a href="#home" className="hover:text-emerald-400">Home</a>
          <a href="#about" className="hover:text-emerald-400">About</a>
          <a href="#rooms" className="hover:text-emerald-400">Rooms</a>
          <a href="#gallery" className="hover:text-emerald-400">Gallery</a>
          <a href="#contact" className="hover:text-emerald-400">Contact</a>
        </div>

      </div>
    </div>
  );
}