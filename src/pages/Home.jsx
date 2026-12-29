
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Rooms from "../sections/Rooms";
import Gallery from "../sections/Gallery";
import News from "../sections/News";
import Contact from "../sections/Contact";
import Footer from "../components/Footer";

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const section = location.state?.scrollTo;

    if (section) {
      const timer = setTimeout(() => {
        const element = document.getElementById(section);

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }

        navigate("/", { replace: true, state: null });
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [location, navigate]);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Rooms />
      <Gallery />
      <News />
      <Contact />
      <Footer />
    </>
  );
}
