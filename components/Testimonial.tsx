"use client";
import React, { useState } from "react";
import TestimonialCard from "./TestimonialCard";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Star from "./Star";
import { AnimatePresence, motion } from "motion/react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sophia Carter",
      title: "Marketing Specialist",
      text: "The team exceeded my expectations! Their dedication to detail were remarkable. I highly recommend their services for anyone looking to enhance their business.",
    },
    {
      name: "Liam Anderson",
      title: "Entrepreneur",
      text: "This has been a game-changer for my startup. The insights and support provided were top-notch. It’s refreshing to work with a team that truly understands your needs.",
    },
    {
      name: "Isabella Garcia",
      title: "Graphic Designer",
      text: "As a designer, I’ve worked with many collaborators, but this experience stood out. Their innovative approach and professionalism left a lasting impression.",
    },
    {
      name: "Ethan Martinez",
      title: "Software Developer",
      text: "Their solutions are both effective and intuitive. They transformed our workflow, making it more streamlined and efficient. Would love to work with them again!",
    },
    {
      name: "Mia Johnson",
      title: "HR Manager",
      text: "They made the whole process so easy for us. From planning to execution, everything was smooth. The results spoke for themselves—an excellent job!",
    },
    {
      name: "Oliver Brown",
      title: "Business Consultant",
      text: "A fantastic experience from start to finish. Their expertise helped us identify and solve key challenges in our business. Highly recommended!",
    },
    {
      name: "Ava Wilson",
      title: "Content Creator",
      text: "Their support helped elevate my content strategy. I was impressed by their creativity and ability to bring fresh ideas to the table.",
    },
    {
      name: "Noah Lee",
      title: "Digital Marketer",
      text: "They delivered beyond expectations. The strategies they implemented resulted in a significant boost in our online engagement. Truly commendable!",
    },
    {
      name: "Emma Thomas",
      title: "Project Manager",
      text: "I appreciated their collaborative approach and deep understanding of project management. Their contribution had a tangible impact on our project's success.",
    },
    {
      name: "James Walker",
      title: "Data Scientist",
      text: "Innovative, reliable, and professional. Their insights were incredibly valuable, helping us make data-driven decisions with confidence.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const getPrevIndex = () =>
    (currentIndex - 1 + testimonials.length) % testimonials.length;
  const getNextIndex = () => (currentIndex + 1) % testimonials.length;

  const fadeAnimation = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: {
      duration: 1.45,
      ease: "easeInOut", // Add easing
    },
  };

  const TestimonialInfo = ({
    name,
    title,
  }: {
    name: string;
    title: string;
  }) => (
    <AnimatePresence mode="wait">
      <motion.div key={name} {...fadeAnimation} className="flex flex-col">
        <p className="italic text-lg font-bold text-black">- {name}</p>
        <p className="text-xs text-black">{title}</p>
      </motion.div>
    </AnimatePresence>
  );

  return (
    <section>
      <div className="flex justify-between mx-28 mb-16">
        <p className="font-poppins flex text-5xl font-semibold w-2/5 it gap-20 ">
          <Star width={100} rotate={270} />
          Hear What Others Say!
        </p>
        <p className="text-xl font-poppins text-slate-300">
          "Voices of Impact: Real Stories, Real Success!"
        </p>
      </div>
      <div className="w-full flex justify-between gap-16 mb-20">
        <div className="w-[23%] flex flex-col justify-between items-end">
          <button
            className="w-16 h-16 rounded-full border-2 flex justify-center items-center border-slate-300 hover:bg-[#3059fd] hover:border-[#3059fd]"
            onClick={() => setCurrentIndex(getPrevIndex())}
          >
            <ArrowLeft color="white" />
          </button>

          <div className="w-full bg-slate-200 rounded-r-lg h-48 pl-10 pr-32 flex flex-col justify-end pb-5">
            <TestimonialInfo
              name={testimonials[getPrevIndex()].name}
              title={testimonials[getPrevIndex()].title}
            />
          </div>
        </div>

        <div className="w-1/2">
          <TestimonialCard data={testimonials[currentIndex]} />
        </div>

        <div className="w-[23%] flex flex-col justify-between items-start gap-16">
          <div className="w-full bg-slate-200 rounded-r-lg h-48 pl-10 pr-32 flex flex-col justify-end pb-5">
            <TestimonialInfo
              name={testimonials[getNextIndex()].name}
              title={testimonials[getNextIndex()].title}
            />
          </div>
          <button
            className="w-16 h-16 rounded-full border-2 flex justify-center items-center border-slate-300 hover:bg-[#3059fd] hover:border-[#3059fd]"
            onClick={() =>
              setCurrentIndex((prev) => (prev + 1) % testimonials.length)
            }
          >
            <ArrowRight color="white" />
          </button>
        </div>
      </div>
    </section>
  );
}
