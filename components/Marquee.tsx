import Marquee from "react-fast-marquee";
function Logo() {
  return (
    <div className="w-36 mx-3 h-16 border text-xl rounded-sm border-white flex items-center justify-center text-white shrink-0">
      Logo
    </div>
  );
}

export default function LogoMarquee({
  direction = "left",
}: {
  direction?: "left" | "right";
}) {
  return (
    <Marquee
      className="mb-5"
      direction={direction}
      gradient
      gradientColor="hsl(230, 31%, 18%)"
      pauseOnHover
    >
      <Logo />
      <Logo />
      <Logo />
      <Logo />
      <Logo />
      <Logo />
      <Logo />
      <Logo />
      <Logo />
    </Marquee>
  );
}
