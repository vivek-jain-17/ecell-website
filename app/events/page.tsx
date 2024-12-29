/* eslint-disable @next/next/no-img-element */
import EventCard from "@/components/EventCard";
import React from "react";

export default function EventsPage() {
  return (
    <div className="bg-black pt-20 ">
      <div className="w-full h-64 events-bg mb-5 flex items-center justify-center flex-col gap-5">
        <p className="font-poppins text-5xl font-semibold">
          Highlights from Our Unforgettable Events
        </p>
        <p className="font-poppins text-lg text-slate-300">
          Vulputate molestie molestie amet leo blandit accumsan. Sapien sed amet
          tellus purus sit odio eget.
        </p>
      </div>
      <div className="w-full px-28 grid grid-cols-3 gap-y-14 justify-items-center py-10">
        <EventCard />
        <EventCard />
        <EventCard />
        <EventCard />
        <EventCard />
      </div>
    </div>
  );
}
