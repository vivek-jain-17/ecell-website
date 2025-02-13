/* eslint-disable @next/next/no-img-element */
import EventCard from "@/components/EventCard";
import React from "react";

export default function EventsPage() {
  return (
    <div className="bg-black pt-20">
      {/* Hero Section */}
      <div className="w-full h-64 events-bg flex flex-col gap-4 sm:gap-5 items-center justify-center mb-5 px-6 text-center">
        <p className="font-poppins text-3xl sm:text-4xl lg:text-5xl font-semibold">
          Highlights from Our Unforgettable Events
        </p>
        <p className="font-poppins text-base sm:text-lg text-slate-300 max-w-3xl">
          Vulputate molestie molestie amet leo blandit accumsan. Sapien sed amet
          tellus purus sit odio eget.
        </p>
      </div>

      {/* Event Cards Grid */}
      <div className="w-full px-6 sm:px-16 lg:px-28 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-14 justify-items-center py-10">
        <EventCard />
        <EventCard />
        <EventCard />
        <EventCard />
        <EventCard />
      </div>
    </div>
  );
}
