"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react"; // Importing icons for menu

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isTeamsOpen, setIsTeamsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen), setIsTeamsOpen(false);
  };
  const toggleTeams = () => setIsTeamsOpen(!isTeamsOpen);

  const teamLinks = [
    { href: "/teams/2023-24", label: "2023-24" },
    { href: "/teams/2024-25", label: "2024-25" },
  ];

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
            onClick={() => setIsTeamsOpen(false)}
            href="/saksham"
            className="border-transparent text-white font-poppins hover:text-blue-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
          >
            Saksham
          </Link>
          <Link
            onClick={() => setIsTeamsOpen(false)}
            href="/events"
            className="border-transparent text-white font-poppins hover:text-blue-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
          >
            Events
          </Link>
          <Link
            onClick={() => setIsTeamsOpen(false)}
            href="/gallery"
            className="border-transparent text-white font-poppins hover:text-blue-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
          >
            Gallery
          </Link>
          <div className="relative flex">
            <button
              onClick={toggleTeams}
              className="border-transparent text-white font-poppins hover:text-blue-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
            >
              Teams <ChevronDown className="ml-1 h-4 w-4" />
            </button>
            {isTeamsOpen && (
              <div className="absolute top-[4.5rem] -left-8 overflow-hidden z-10 mt-2 w-36 rounded-md bg-[#1f1f1f] shadow-lg">
                {teamLinks.map((team) => (
                  <Link
                    key={team.href}
                    href={team.href}
                    className="block px-5 py-4 text-sm text-white hover:bg-blue-700 "
                    onClick={() => setIsTeamsOpen(false)}
                  >
                    {team.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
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
            href="/saksham"
            className="block text-white font-poppins hover:text-blue-700 py-2"
            onClick={toggleMenu}
          >
            Saksham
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
          <button
            onClick={toggleTeams}
            className="w-full text-left text-white font-poppins hover:text-blue-700 py-2 flex items-center justify-between"
          >
            Teams <ChevronDown className="h-4 w-4" />
          </button>
          {isTeamsOpen && (
            <div className="pl-4">
              {teamLinks.map((team) => (
                <Link
                  key={team.href}
                  href={team.href}
                  className="block text-white font-poppins hover:text-blue-700 py-2"
                  onClick={() => {
                    setIsTeamsOpen(false);
                    setIsOpen(false);
                  }}
                >
                  {team.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
