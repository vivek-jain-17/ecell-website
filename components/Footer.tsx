import { Instagram, Linkedin } from "lucide-react";
import Link from "next/link";
import Star from "./Star";

export default function Footer() {
  return (
    <footer className="w-full">
      <div className="flex items-center ml-28 gap-3">
        <Star width={75} rotate={105} />
        <div className="w-3/5 h-[1px] bg-white" />
        <Star width={75} />
      </div>
      <div className="flex mx-28 py-10 gap-56">
        <div className="flex flex-col gap-2">
          <p className="text-4xl">LOGO</p>
          <p className="font-poppins">
            "Empowering Ideas, Building Futures - Together!"
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <p className="font-poppins">Pages</p>
          <Link
            className="text-slate-400 hover:text-white font-poppins"
            href="/"
          >
            Home
          </Link>
          <Link
            className="text-slate-400 hover:text-white font-poppins"
            href="/"
          >
            About
          </Link>
          <Link
            className="text-slate-400 hover:text-white font-poppins"
            href="/"
          >
            Events
          </Link>
          <Link
            className="text-slate-400 hover:text-white font-poppins"
            href="/"
          >
            Gallery
          </Link>
        </div>
        <div className="flex flex-col gap-4">
          <p>Contact us</p>
          <div className="flex gap-2">
            <button className="p-2 rounded-full border border-slate-400 text-slate-400 hover:bg-slate-400 hover:text-white">
              <Instagram size={20} />
            </button>
            <button className="p-2 rounded-full border border-slate-400 text-slate-400 hover:bg-slate-400 hover:text-white">
              <Linkedin size={20} />
            </button>
            <button className="p-2 rounded-full border border-slate-400 text-slate-400 hover:bg-slate-400 hover:text-white">
              <Instagram size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
