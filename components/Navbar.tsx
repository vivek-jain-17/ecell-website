"use client"
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react"; // Importing icons for menu

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle the mobile menu
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#1f1f1f]/70 backdrop-blur-lg">
      <div className="flex justify-between h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex-shrink-0 flex items-center">
          <Link href="/" className="font-bold text-3xl font-poppins text-white">
            E-Cell
          </Link>
        </div>
        
        {/* Desktop Links */}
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

        {/* Mobile Hamburger Menu */}
        <div className="sm:hidden flex items-center">
          <button onClick={toggleMenu} className="text-white">
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="sm:hidden bg-[#1f1f1f]/70 backdrop-blur-lg p-4">
          <Link
            href="#about"
            className="block text-white font-poppins hover:text-blue-700 py-2"
            onClick={toggleMenu}
          >
            About
          </Link>
          <Link
            href="/events"
            className="block text-white font-poppins hover:text-blue-700 py-2"
            onClick={toggleMenu}
          >
            Events
          </Link>
          <Link
            href="/gallery"
            className="block text-white font-poppins hover:text-blue-700 py-2"
            onClick={toggleMenu}
          >
            Gallery
          </Link>
        </div>
      )}
    </nav>
  );
}
