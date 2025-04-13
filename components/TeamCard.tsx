import React from "react";
import Image from "next/image";

export default function TeamCard({
  name,
  position,
  url,
}: {
  name: string;
  position: string;
  url: string;
}) {
  return (
    <div className="relative md:w-80 md:h-96 w-48 h-56 rounded-md overflow-hidden group">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={url} alt={name} className="w-full h-full object-cover" />
        {/* Dark overlay that shows on hover */}
        <div className="absolute inset-0 bg-black/50 transition-opacity duration-300 group-hover:opacity-70 opacity-40" />
      </div>

      {/* Text content */}
      <div className="relative h-full flex flex-col justify-end p-6 z-10">
        <h3 className="font-poppins font-semibold text-lg md:text-xl text-white truncate">
          {name}
        </h3>
        <p className="font-poppins text-sm md:text-base text-gray-200 truncate">
          {position}
        </p>
      </div>
    </div>
  );
}
