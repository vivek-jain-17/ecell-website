/* eslint-disable @next/next/no-img-element */
import React from "react";

export default function SpeakerCard({ text }: { text: any }) {
  return (
    <div className="w-[17rem] h-80 rounded-3xl bg-blue-300 embla_slide">
      {text}
    </div>
  );
}
