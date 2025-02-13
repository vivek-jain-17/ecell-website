import Button from "./Button";

export default function Team() {
  return (
    <section className="w-full flex items-center py-12">
      <div className="flex px-6 md:px-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center w-full">
          {/* Left side - Team grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-zinc-200 w-full aspect-square rounded-lg"></div>
            <div className="bg-zinc-200 w-full aspect-square rounded-lg"></div>
            <div className="bg-zinc-200 w-full aspect-square rounded-full"></div>

            <div className="bg-zinc-200 w-full aspect-square rounded-full"></div>
            <div className="bg-zinc-200 w-full aspect-square rounded-lg"></div>
            <div className="bg-zinc-200 w-full aspect-square rounded-lg"></div>
          </div>

          {/* Right side - Text and Button */}
          <div className="text-center md:text-left">
            <p className="font-poppins text-3xl md:text-4xl font-bold mb-6 md:mb-10">
              Meet Our Teams
            </p>
            <p className="font-poppins text-lg md:text-xl mb-10 md:mb-16 text-zinc-400">
              "Meet the Visionaries Behind the Innovation: Where Ideas
              Turn into Action!"
            </p>
            <div className="flex justify-center md:justify-start">
              <Button text="Explore More" className="text-lg px-4 py-2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
