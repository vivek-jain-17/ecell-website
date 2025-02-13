import { Instagram, Linkedin } from "lucide-react";
import Link from "next/link";
import Star from "./Star";

export default function Footer() {
  return (
    <footer className="w-full px-6 md:px-28 py-10">
      {/* Star Divider */}
      <div className="flex items-center justify-center md:ml-28 gap-3 mb-10">
        <Star width={60} rotate={105} />
        <div className="w-2/5 h-[1px] bg-white" />
        <Star width={60} />
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 md:gap-56">
        {/* Logo & Tagline */}
        <div className="flex flex-col gap-2 text-center md:text-left">
          <p className="text-3xl md:text-4xl font-bold">LOGO</p>
          <p className="font-poppins text-sm md:text-base text-slate-300">
            "Empowering Ideas, Building Futures - Together!"
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <p className="font-poppins text-lg text-white">Pages</p>
          {["Home", "About", "Events", "Gallery"].map((page) => (
            <Link
              key={page}
              className="text-slate-400 hover:text-white font-poppins transition-colors"
              href="/"
            >
              {page}
            </Link>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <p className="font-poppins text-lg text-white">Contact us</p>
          <div className="flex gap-4 justify-center md:justify-start">
            {[
              { Icon: Instagram, link: "https://instagram.com" },
              { Icon: Linkedin, link: "https://linkedin.com" },
            ].map(({ Icon, link }, index) => (
              <Link key={index} href={link} target="_blank">
                <button className="group p-2 rounded-full border border-slate-400 text-slate-400 hover:bg-slate-400 hover:text-white transition-all">
                  <Icon size={20} className="group-hover:scale-110 transition-transform" />
                </button>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
