import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Events from "../components/Events";
import Speakers from "../components/Speakers";
import Footer from "../components/Footer";
import Team from "@/components/Team";
import Partners from "@/components/Partners";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      <About />
      <Speakers />
      <Team />
      <Partners />
      <Events />
      <Footer />
    </div>
  );
}
