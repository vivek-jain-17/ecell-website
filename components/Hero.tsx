import React from "react";
import HeroButton from "./HeroButton";

export default function Hero() {
  return (
    <div className="inset-0 h-[60vh] md:h-[80vh] flex gap-6 md:gap-10 flex-col items-center justify-center w-full px-4 bg-[linear-gradient(to_right,#80808012_1px,transparent_2px),linear-gradient(to_bottom,#80808012_2px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]">
      <p className="text-white text-4xl md:text-6xl font-poppins mb-3 md:mb-5 text-center">
        E-cell Rgit
      </p>
      <HeroButton href="#about" />
    </div>
  );
}
