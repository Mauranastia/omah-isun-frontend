import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Rooms from "../sections/Rooms";
import Gallery from "../sections/Gallery";
import News from "../sections/News";
import Contact from "../sections/Contact";
import Footer from "../components/Footer";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Rooms/>
      <Gallery/>
      <News/>
      <Contact/>
      <Footer/>
    </>
  );
}