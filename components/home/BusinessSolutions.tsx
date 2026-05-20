"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const solutions = [
  {
    title: "Surprise Bags",
    description:
      "Unlock revenue from surplus food and help users rescue meals at lower prices.",
    image: "/images/business-1.jpg",
    for: "Food Retail, Food Service, Catering",
  },

  {
    title: "Too Good To Go Platform",
    description:
      "Modular software helping retailers manage and redistribute surplus food.",
    image: "/images/business-2.jpg",
    for: "Grocery Retail",
  },

  {
    title: "Date Labelling Initiative",
    description:
      "Reduce household waste through smarter date labeling systems.",
    image: "/images/business-3.jpg",
    for: "FMCGs, Wholesale, Retail",
  },

  {
    title: "Too Good To Go Parcels",
    description:
      "Create food parcels from surplus products and deliver them directly.",
    image: "/images/business-4.jpg",
    for: "Manufacturing, Wholesale",
  },
];

export default function BusinessSolutions() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden bg-[#f7f4ef] py-32">

      <div className="mx-auto max-w-7xl px-6">

        {/* heading */}
        <div className="mx-auto max-w-4xl text-center">

          <h2 className="text-5xl md:text-7xl font-black uppercase text-[#005c5c] leading-none">
            Our Business
            <br />
            Solutions
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-[#005c5c]/70">
            We offer a range of solutions to empower food distributors
            and businesses to reduce waste efficiently.
          </p>

        </div>

        {/* content */}
        <div className="mt-24 grid grid-cols-1 gap-16 lg:grid-cols-2">

          {/* LEFT IMAGE */}
          <div className="relative flex items-center justify-center min-h-[700px]">

            <AnimatePresence mode="wait">

              <motion.div
                key={solutions[active].image}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45 }}
                className="absolute"
              >

                <Image
                  src={solutions[active].image}
                  alt={solutions[active].title}
                  width={600}
                  height={700}
                  className="h-auto w-full max-w-[600px] rounded-[40px] object-cover shadow-2xl"
                />

              </motion.div>

            </AnimatePresence>

          </div>

          {/* RIGHT CARDS */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            {solutions.map((item, index) => (
              <motion.button
                key={index}
                onMouseEnter={() => setActive(index)}
                onClick={() => setActive(index)}
                whileHover={{ y: -8 }}
                className={`group relative overflow-hidden rounded-[30px] border p-8 text-left transition-all duration-300 ${
                  active === index
                    ? "border-[#005c5c] bg-[#005c5c] text-white shadow-2xl"
                    : "border-black/10 bg-white/60 text-[#005c5c]"
                }`}
              >

                {/* glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative z-10">

                  <h3 className="text-3xl font-black uppercase leading-tight">
                    {item.title}
                  </h3>

                  <p
                    className={`mt-6 text-base leading-relaxed ${
                      active === index
                        ? "text-white/80"
                        : "text-[#005c5c]/70"
                    }`}
                  >
                    {item.description}
                  </p>

                  <div className="mt-8">

                    <span
                      className={`text-sm uppercase tracking-wider ${
                        active === index
                          ? "text-white/50"
                          : "text-[#005c5c]/40"
                      }`}
                    >
                      For:
                    </span>

                    <p
                      className={`mt-2 text-lg font-medium ${
                        active === index
                          ? "text-white"
                          : "text-[#005c5c]"
                      }`}
                    >
                      {item.for}
                    </p>

                  </div>

                </div>

              </motion.button>
            ))}

          </div>

        </div>

        {/* bottom cta */}
        <div className="mt-32 text-center">

          <h3 className="mx-auto max-w-5xl text-4xl md:text-6xl font-black uppercase leading-tight text-[#005c5c]">
            Join Over 180,000 Businesses
            <br />
            Fighting Food Waste
          </h3>

          <div className="mt-16 flex flex-col items-center justify-center gap-6 md:flex-row">

            <button className="rounded-full bg-[#005c5c] px-10 py-5 text-lg font-semibold text-white transition hover:scale-105">
              Download The App
            </button>

            <button className="rounded-full border border-[#005c5c]/20 bg-white px-10 py-5 text-lg font-semibold text-[#005c5c] transition hover:scale-105">
              Business Sign Up
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}