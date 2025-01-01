import React from "react";
import HeroButton from "./HeroButton";

export default function Hero() {
  return (
    <div className="inset-0 h-[80vh] flex gap-10 flex-col items-center justify-center w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_2px),linear-gradient(to_bottom,#80808012_2px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]">
      <p className="text-white text-6xl font-poppins mb-5">E-cell Rgit</p>
      <HeroButton />
    </div>
  );
}
