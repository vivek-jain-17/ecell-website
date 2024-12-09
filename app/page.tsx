import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Events from "../components/Events";
import Speakers from "../components/Speakers";
import Connect from "../components/Connect";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      <About />
      <Events />
      <Speakers />
      <Connect />
      <Footer />
    </div>
  );
}
