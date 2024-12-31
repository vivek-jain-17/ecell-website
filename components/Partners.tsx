import React from "react";
import Button from "./Button";
import LogoMarquee from "./Marquee";

export default function Partners() {
  return (
    <section id="partners" className="py-16 flex w-full flex-col items-center ">
      <div className="flex gap-40 px-28 mb-20 flex-nowrap">
        <p className="font-poppins flex text-5xl font-semibold whitespace-nowrap">
          Our Partners
        </p>
        <div>
          <p className="font-poppins text-xl text-justify mb-5 text-slate-300">
            Vulputate molestie molestie amet leo blandit accumsan. Sapien sed
            amet tellus purus sit odio eget.
          </p>
          <Button text="Partner?" className="text-lg p-2" />
        </div>
      </div>
      <div className="w-full mb-8">
        <LogoMarquee />
        <LogoMarquee direction="right" />
      </div>
    </section>
  );
}
