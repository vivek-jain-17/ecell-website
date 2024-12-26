import Button from "./Button";

export default function Team() {
  return (
    <section className=" min-h-screen w-full flex items-center py-20">
      <div className="flex px-28 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Team grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-zinc-200 size-full rounded-lg"></div>
            <div className="bg-zinc-200 size-full rounded-lg"></div>
            <div className="bg-zinc-200 aspect-square rounded-full"></div>

            <div className="bg-zinc-200 aspect-square rounded-full"></div>
            <div className="bg-zinc-200 size-full rounded-lg"></div>
            <div className="bg-zinc-200 size-full rounded-lg"></div>
          </div>

          <div className="">
            <h2 className="font-poppins text-4xl font-bold mb-10">
              Meet Our Teams
            </h2>
            <p className="font-poppins text-xl text-justify mb-16 text-zinc-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
              quis dolor elementum, finibus lectus in, iaculis ante. Fusce arcu
              ante.
            </p>
            <Button text="Explore More" className="text-lg p-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
