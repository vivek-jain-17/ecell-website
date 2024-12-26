import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function Button({
  text,
  className,
}: {
  text: string;
  className: string;
}) {
  return (
    <button
      className={`flex items-center bg-blue-600 rounded-full gap-5 text-white ${className}`}
    >
      <p className="ml-5 mr-4 font-poppins">{text}</p>
      <div className="bg-white h-7 w-7 p-1 rounded-full flex items-center justify-center">
        <ArrowUpRight color="#262932" />
      </div>
    </button>
  );
}
