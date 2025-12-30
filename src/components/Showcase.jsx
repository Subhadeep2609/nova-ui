import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Section from "./Section";

const images = [
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  "https://images.unsplash.com/photo-1556155092-490a1ba16284",
  "https://images.unsplash.com/photo-1559028012-481c04fa702d",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0",
];

export default function Showcase() {
  const [[index, direction], setIndex] = useState([0, 0]);

  const paginate = (newDirection) => {
    setIndex(([prev]) => {
      const nextIndex =
        (prev + newDirection + images.length) % images.length;
      return [nextIndex, newDirection];
    });
  };

  const variants = {
    enter: (direction) => ({
      opacity: 0,
      x: direction > 0 ? 40 : -40,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (direction) => ({
      opacity: 0,
      x: direction > 0 ? -40 : 40,
    }),
  };

  return (
    <Section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        
        {/* Text */}
        <div>
          <h2 className="text-4xl font-heading mb-6">
            Designed for{" "}
            <span className="text-emerald-400">modern teams</span>
          </h2>

          <p className="text-gray-400 mb-10 max-w-md">
            Seamlessly switch between product views. Each screen
            represents a real workflow — dashboards, analytics,
            and mobile layouts.
          </p>

          <div className="flex gap-4">
            <button
              onClick={() => paginate(-1)}
              className="btn-outline px-6"
            >
              ←
            </button>
            <button
              onClick={() => paginate(1)}
              className="btn-outline px-6"
            >
              →
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="relative overflow-hidden rounded-2xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.img
              key={index}
              src={images[index]}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: 0.45,
                ease: "easeOut",
              }}
              className="rounded-2xl shadow-2xl absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Spacer to preserve height */}
          <div className="opacity-0">
            <img
              src={images[0]}
              alt=""
              className="w-full"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
