"use client";

import Image from "next/image";
import Marquee from "@/components/ui/Marquee";

import {
  ShoppingBag,
  Pizza,
  Globe,
  Store,
} from "lucide-react";

export default function WhyUse() {
  return (
    <section className="relative overflow-hidden bg-[#f7f4ef] pt-28 md:pt-32">

      {/* Heading */}
      <div className="mx-auto mb-16 md:mb-24 max-w-5xl px-6 text-center">

        <h2 className="text-[#005c5c] font-black text-5xl md:text-7xl uppercase">
          WHY USE
        </h2>

        <h3 className="mt-3 text-[#ff7f73] font-black text-5xl md:text-8xl uppercase leading-none">
          Too Good To Go
        </h3>

      </div>

      {/* ================= DESKTOP ================= */}
      <div className="relative mx-auto hidden max-w-7xl min-h-[850px] px-6 lg:block">

        {/* Left Top */}
        <div className="absolute left-8 top-52 flex flex-col items-center text-center">

          <ShoppingBag
            size={56}
            strokeWidth={1.8}
            className="mb-5 text-[#005c5c]"
          />

          <h4 className="max-w-[260px] text-[#005c5c] font-black text-2xl leading-snug tracking-tight uppercase">
            ENJOY GOOD FOOD
            <br />
            AT ½ PRICE OR LESS
          </h4>

        </div>

        {/* Left Bottom */}
        <div className="absolute left-8 top-[500px] flex flex-col items-center text-center">

          <Globe
            size={56}
            strokeWidth={1.8}
            className="mb-5 text-[#005c5c]"
          />

          <h4 className="max-w-[290px] text-[#005c5c] font-black text-2xl leading-snug tracking-tight uppercase">
            HELP THE ENVIRONMENT
            <br />
            BY REDUCING FOOD WASTE
          </h4>

        </div>

        {/* Right Top */}
        <div className="absolute right-8 top-52 flex flex-col items-center text-center">

          <Pizza
            size={56}
            strokeWidth={1.8}
            className="mb-5 text-[#005c5c]"
          />

          <h4 className="max-w-[250px] text-[#005c5c] font-black text-2xl leading-snug tracking-tight uppercase">
            RESCUE FOOD
            <br />
            NEAR YOU
          </h4>

        </div>

        {/* Right Bottom */}
        <div className="absolute right-8 top-[500px] flex flex-col items-center text-center">

          <Store
            size={56}
            strokeWidth={1.8}
            className="mb-5 text-[#005c5c]"
          />

          <h4 className="max-w-[320px] text-[#005c5c] font-black text-2xl leading-snug tracking-tight uppercase">
            TRY SOMETHING NEW
            <br />
            FROM LOCAL CAFES
          </h4>

        </div>

        {/* Center Image */}
        <div className="relative flex justify-center -mt-24">

          <Image
            src="/images/food-rescue.png"
            alt="Food Bag"
            width={760}
            height={760}
            className="w-full max-w-[760px] h-auto object-contain"
          />

        </div>

      </div>

      {/* ================= MOBILE ================= */}
      <div className="lg:hidden relative px-6 pb-10">

        <div className="grid grid-cols-2 gap-y-14 gap-x-6 text-center max-w-md mx-auto">

          {/* Item 1 */}
          <div className="flex flex-col items-center">

            <ShoppingBag
              size={42}
              strokeWidth={1.8}
              className="mb-4 text-[#005c5c]"
            />

            <h4 className="text-[#005c5c] font-black text-[15px] leading-snug uppercase">
              ENJOY GOOD FOOD AT ½ PRICE OR LESS
            </h4>

          </div>

          {/* Item 2 */}
          <div className="flex flex-col items-center">

            <Pizza
              size={42}
              strokeWidth={1.8}
              className="mb-4 text-[#005c5c]"
            />

            <h4 className="text-[#005c5c] font-black text-[15px] leading-snug uppercase">
              RESCUE FOOD NEAR YOU
            </h4>

          </div>

          {/* Item 3 */}
          <div className="flex flex-col items-center">

            <Globe
              size={42}
              strokeWidth={1.8}
              className="mb-4 text-[#005c5c]"
            />

            <h4 className="text-[#005c5c] font-black text-[15px] leading-snug uppercase">
              HELP THE ENVIRONMENT BY REDUCING FOOD WASTE
            </h4>

          </div>

          {/* Item 4 */}
          <div className="flex flex-col items-center">

            <Store
              size={42}
              strokeWidth={1.8}
              className="mb-4 text-[#005c5c]"
            />

            <h4 className="text-[#005c5c] font-black text-[15px] leading-snug uppercase">
              TRY SOMETHING NEW FROM LOCAL CAFES, BAKERIES OR RESTAURANTS
            </h4>

          </div>

        </div>

        {/* Bottom Image */}
        <div className="relative flex justify-center mt-10">

          <Image
            src="/images/food-rescue.png"
            alt="Food Bag"
            width={500}
            height={500}
            className="w-full max-w-[420px] h-auto object-contain"
          />

        </div>

      </div>

      {/* Running Text */}
      <Marquee />

    </section>
  );
}