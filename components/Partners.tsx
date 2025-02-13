import React from "react";
import Button from "./Button";
import LogoMarquee from "./Marquee";

export default function Partners() {
  return (
    <section id="partners" className="py-12 flex w-full flex-col items-center">
      <div className="flex flex-col md:flex-row gap-10 md:gap-40 px-6 md:px-28 mb-16 md:mb-20 items-center md:items-start">
        <p className="font-poppins text-4xl md:text-5xl font-semibold whitespace-nowrap text-center md:text-left">
          Our Partners
        </p>
        <div className="text-center md:text-left">
          <p className="font-poppins text-lg md:text-xl mb-6 md:mb-5 text-slate-300">
            "Stronger Together: Meet the Partners Driving Innovation Forward!"
          </p>
          <div className="flex justify-center md:justify-start">
            <Button text="Partner?" className="text-lg px-4 py-2" />
          </div>
        </div>
      </div>
      <div className="w-full mb-8">
        <LogoMarquee />
        <LogoMarquee direction="right" />
      </div>
    </section>
  );
}
