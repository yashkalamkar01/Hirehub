import React from "react";
import { motion } from "framer-motion";
import HeroImg from "../assets/Hero.jpg..jpg";

function HeroSection() {
  return (
    <section className="w-full bg-[#e5f1ff] flex justify-center py-6 md:py-10 px-3 md:px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full max-w-7xl bg-white rounded-2xl md:rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2 items-center p-5 md:p-10"
      >
        {/* LEFT TEXT SIDE */}
        <div className="space-y-4 md:space-y-6 text-center md:text-left">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">
            Let’s Work<br />Together to Create<br />Wonders with Us
          </h1>

          <p className="text-gray-600 text-sm sm:text-base md:text-lg">
            A visionary creative, crafting captivating wonders through art and
            design. Adept at turning imagination into extraordinary reality.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-4 md:mt-6 justify-center md:justify-start">
            <button className="px-5 py-2.5 md:px-6 md:py-3 bg-purple-500 text-white rounded-full shadow-lg hover:bg-purple-600 text-sm md:text-base">
              Let’s Talk
            </button>
            <button className="px-5 py-2.5 md:px-6 md:py-3 border border-gray-400 rounded-full hover:bg-gray-100 text-sm md:text-base">
              Start Project
            </button>
          </div>

          {/* STATS */}
          <div className="flex justify-between sm:justify-center md:justify-start gap-4 sm:gap-8 md:gap-10 mt-6 md:mt-8 text-center">
            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold">15+</h2>
              <p className="text-gray-600 text-xs md:text-sm">years experience</p>
            </div>
            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold">26K</h2>
              <p className="text-gray-600 text-xs md:text-sm">projects success</p>
            </div>
            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold">98%</h2>
              <p className="text-gray-600 text-xs md:text-sm">satisfied rate</p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE SIDE */}
        <div className="relative flex justify-center mt-8 md:mt-0">
          {/* MAIN IMAGE */}
          <img
            src={HeroImg}
            alt="Hero Pic"
            className="w-[260px] sm:w-[320px] md:w-[420px] object-contain z-20"
          />

          {/* FLOATING TAGS (hide on small screens) */}
          <div className="hidden sm:block absolute top-10 right-0 bg-white px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-md z-30 text-xs md:text-sm">
            Illustration
          </div>

          <div className="hidden sm:block absolute top-24 right-4 bg-white px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-md z-30 text-xs md:text-sm">
            Graphic Design
          </div>

          <div className="hidden sm:block absolute bottom-8 right-8 bg-white px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-md z-30 text-xs md:text-sm">
            Creative Branding
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default HeroSection;








