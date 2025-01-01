import Star from "./Star";

export default function About() {
  return (
    <section id="about" className=" py-12 flex w-full flex-col items-center ">
      <p className="font-poppins text-2xl font-bold mb-5">About us</p>
      <p className="flex gap-2 font-nunito text-5xl font-bold items-center">
        <Star width={75} />
        It’s not about ideas. It’s about making ideas happen.
        <Star width={75} rotate={110} />
      </p>
      <div className="flex w-full px-28 gap-10 mt-8">
        <div className="h-96 w-1/3 bg-gray-300 rounded-sm " />
        <p className="w-2/3 text-justify mt-10 font-poppins text-xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
          quis dolor elementum, finibus lectus in, iaculis ante. Fusce arcu
          ante, faucibus sit amet commodo sit amet, tempor at erat. Nunc mollis
          quam venenatis egestas hendrerit. Nullam
        </p>
      </div>
    </section>
  );
}
