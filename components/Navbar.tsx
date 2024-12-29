import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#1f1f1f]/70  backdrop-blur-lg ">
      <div className="flex justify-between h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex-shrink-0 flex items-center">
          <Link href="/" className="font-bold text-3xl font-poppins text-white">
            E-Cell
          </Link>
        </div>
        <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
          <Link
            href="#about"
            className="border-transparent text-white font-poppins hover:text-blue-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
          >
            About
          </Link>
          <Link
            href="/events"
            className="border-transparent text-white font-poppins hover:text-blue-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
          >
            Events
          </Link>
          <Link
            href="/gallery"
            className="border-transparent text-white font-poppins hover:text-blue-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
          >
            Gallery
          </Link>
        </div>
      </div>
    </nav>
  );
}
