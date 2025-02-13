/* eslint-disable @next/next/no-img-element */
import React from "react";

export default function GalleryPage() {
  return (
    <div className="bg-black pt-20">
      <div className="w-full h-64 gallery-bg mb-5 flex items-center justify-center flex-col gap-5">
        <p className="font-poppins text-5xl font-semibold">Captured Moments</p>
        <p className="font-poppins text-xl text-slate-300">
          A closer look at what makes us unique.
        </p>
      </div>

      {/* Responsive columns with padding adjustments */}
      <div className="columns-1 sm:columns-2 lg:columns-3 px-4 sm:px-8 lg:px-16 [&>img:not(:first-child)]:mt-5 pb-5">
        <img
          className="h-auto max-w-full rounded-lg"
          src="https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image.jpg"
          alt=""
        />
        <img
          className="h-auto max-w-full rounded-lg"
          src="https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-1.jpg"
          alt=""
        />
        <img
          className="h-auto max-w-full rounded-lg"
          src="https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-2.jpg"
          alt=""
        />
        <img
          className="h-auto max-w-full rounded-lg"
          src="https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-3.jpg"
          alt=""
        />
        <img
          className="h-auto max-w-full rounded-lg"
          src="https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-4.jpg"
          alt=""
        />
        <img
          className="h-auto max-w-full rounded-lg"
          src="https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-5.jpg"
          alt=""
        />
        <img
          className="h-auto max-w-full rounded-lg"
          src="https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-6.jpg"
          alt=""
        />
        <img
          className="h-auto max-w-full rounded-lg"
          src="https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-4.jpg"
          alt=""
        />
      </div>
    </div>
  );
}
