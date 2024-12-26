import { start } from "repl";
import Carousel from "./Carousel";

export default function Speakers() {
  // const speakers = [
  //   {
  //     name: "Jane Doe",
  //     role: "Founder & CEO, TechStart",
  //     image: "/placeholder.svg?height=400&width=400",
  //   },
  //   {
  //     name: "John Smith",
  //     role: "Venture Capitalist, InnoFund",
  //     image: "/placeholder.svg?height=400&width=400",
  //   },
  //   {
  //     name: "Emily Johnson",
  //     role: "Serial Entrepreneur",
  //     image: "/placeholder.svg?height=400&width=400",
  //   },
  // ];
  const SLIDE_COUNT = 6;
  const SLIDES = Array.from(Array(SLIDE_COUNT).keys());

  return (
    <section id="speakers" className="py-12 w-full px-28 bg-white ">
      <div className="flex gap-40 mb-20">
        <p className="font-poppins text-5xl font-semibold">
          Our Inspirational Speakers
        </p>
        <p className="font-poppins text-xl text-justify">
          Vulputate molestie molestie amet leo blandit accumsan. Sapien sed amet
          tellus purus sit odio eget.
        </p>
      </div>
      <div>
        <Carousel slides={SLIDES} options={{ loop: true, align: "start" }} />
      </div>
    </section>
  );
}
