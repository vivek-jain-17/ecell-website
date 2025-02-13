import Carousel from "./Carousel";

export default function Speakers() {
  const SLIDE_COUNT = 10;
  const SLIDES = Array.from(Array(SLIDE_COUNT).keys());

  return (
    <section id="speakers" className="py-12 w-full px-6 md:px-28">
      <div className="flex flex-col md:flex-row gap-10 md:gap-40 mb-16 md:mb-20 items-center md:items-start">
        <p className="font-poppins text-4xl md:text-5xl font-semibold text-center md:text-left">
          Our Inspirational Speakers
        </p>
        <p className="font-poppins text-lg md:text-xl text-center md:text-justify">
          Empowering Minds, Igniting Futures: Meet the Voices that Inspire!
        </p>
      </div>
      <div>
        <Carousel slides={SLIDES} options={{ loop: true, align: "start" }} />
      </div>
    </section>
  );
}
