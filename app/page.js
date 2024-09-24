import HomeSection from "@/components/sections/HomeSection";
import AboutSection from "@/components/sections/AboutSection";
import EventsSection from "@/components/sections/EventsSection";
import SpeakersSection from "@/components/sections/SpeakersSection";

export default function Home() {
  return (
    <div>
      <main>
        <HomeSection />
        <AboutSection />
        <EventsSection />
        <SpeakersSection />
      </main>
    </div>
  );
}
