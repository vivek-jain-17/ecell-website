import Hero from "../components/Hero";
import About from "../components/About";
import Speakers from "../components/Speakers";
import Footer from "../components/Footer";
import Team from "@/components/Team";
import Partners from "@/components/Partners";
import Testimonials from "@/components/Testimonial";

export default function Home() {
  return (
    <div className="min-h-screen w-full items-center pt-24 page-gradient">
      <Hero />
      <About />

      <Speakers />

      <Team />

      <Partners />
      <Testimonials />
      <Footer />
    </div>
  );
}
