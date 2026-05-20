"use client";

import Image from "next/image";
import Marquee from "@/components/ui/Marquee";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const slides = [
  {
    title: (
      <>
        Rescue
        <br />
        Food Easily
      </>
    ),
    description:
      "Discover surplus meals and groceries from restaurants, bakeries, and cafes around you — all at a lower price.",
    image: "/images/app-phone.jpg",
    floating: "/images/bakery.jpg",
  },

  {
    title: (
      <>
        Save
        <br />
        More Daily
      </>
    ),
    description:
      "Reserve delicious surprise bags in seconds and enjoy quality meals without overspending.",
    image: "/images/app-phone-2.jpg",
    floating: "/images/grocery.jpg",
  },

  {
    title: (
      <>
        Reduce
        <br />
        Food Waste
      </>
    ),
    description:
      "Help local stores reduce food waste while supporting a more sustainable future.",
    image: "/images/app-phone-3.jpg",
    floating: "/images/salad.jpg",
  },
];

export default function HowItWorks() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#005c5c] to-[#003f3f] text-white pt-32">

      {/* glow background */}
      <div className="absolute left-[-200px] top-20 h-[500px] w-[500px] rounded-full bg-emerald-400/10 blur-[140px]" />

      <div className="absolute right-[-200px] bottom-0 h-[400px] w-[400px] rounded-full bg-cyan-400/10 blur-[120px]" />

      {/* TOP BLOCK */}
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-24 px-6 lg:grid-cols-2">

        {/* LEFT */}
        <div className="max-w-xl">

          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.2em] text-emerald-200 backdrop-blur-md">
            How It Works
          </span>

          <AnimatePresence mode="wait">

            <motion.div
              key={current}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.4 }}
            >

              <h2 className="mt-8 text-5xl font-black uppercase leading-[0.9] md:text-7xl">
                {slides[current].title}
              </h2>

              <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/70">
                {slides[current].description}
              </p>

            </motion.div>

          </AnimatePresence>

          {/* controls */}
          <div className="mt-14 flex items-center gap-6">

            <button
              onClick={prevSlide}
              className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-2xl backdrop-blur-md transition hover:bg-white/10"
            >
              ←
            </button>

            {/* indicators */}
            <div className="flex gap-3">

              {slides.map((_, index) => (
                <span
                  key={index}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    current === index
                      ? "w-10 bg-white"
                      : "w-2.5 bg-white/30"
                  }`}
                />
              ))}

            </div>

            <button
              onClick={nextSlide}
              className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-2xl backdrop-blur-md transition hover:bg-white/10"
            >
              →
            </button>

          </div>

        </div>

        {/* RIGHT */}
        <div className="relative flex justify-center lg:justify-end">

          <AnimatePresence mode="wait">

            <motion.div
              key={slides[current].image}
              initial={{ opacity: 0, scale: 0.92, x: 80 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.92, x: -80 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-md"
            >

              <Image
                src={slides[current].image}
                alt="App"
                width={620}
                height={760}
                className="h-auto w-full max-w-[580px] object-cover"
              />

            </motion.div>

          </AnimatePresence>

          {/* floating card */}
          <AnimatePresence mode="wait">

            <motion.div
              key={slides[current].floating}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.5 }}
              className="absolute -bottom-10 -left-10 hidden rounded-[30px] border border-white/10 bg-white/10 p-3 shadow-2xl backdrop-blur-xl md:block"
            >

              <Image
                src={slides[current].floating}
                alt="Floating"
                width={220}
                height={220}
                className="rounded-[22px] object-cover"
              />

            </motion.div>

          </AnimatePresence>

        </div>

      </div>

      {/* SECOND BLOCK */}
      <div className="relative z-10 mx-auto mt-40 grid max-w-7xl grid-cols-1 items-center gap-24 px-6 pb-32 lg:grid-cols-2">

        {/* image */}
        <div className="relative flex justify-center lg:justify-start">

          <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-10 shadow-2xl backdrop-blur-md">

            <Image
              src="/images/parcel-box.png"
              alt="Parcel"
              width={520}
              height={420}
              className="h-auto w-full max-w-[500px] object-contain"
            />

          </div>

        </div>

        {/* content */}
        <div className="max-w-2xl">

          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.2em] text-emerald-200 backdrop-blur-md">
            Introducing
          </span>

          <h2 className="mt-8 text-4xl font-black uppercase leading-[1] md:text-6xl">
            Too Good
            <br />
            To Go Parcels
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-white/70">
            Order curated food parcels directly from manufacturers and
            wholesalers with convenient delivery right to your doorstep.
          </p>

          {/* button */}
          <button className="mt-10 rounded-full bg-white px-8 py-4 font-semibold text-[#005c5c] transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95">
            Find Out More
          </button>

        </div>

      </div>

      {/* MARQUEE */}
      <div className="border-t border-white/10 bg-black/10 backdrop-blur-md">
        <Marquee />
      </div>

    </section>
  );
}