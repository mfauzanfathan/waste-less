import Image from "next/image";
import Marquee from "@/components/ui/Marquee";

export default function WhyUse() {
  return (
    <section className="relative overflow-hidden bg-[#f7f4ef] pt-32">

      {/* Heading */}
      <div className="mx-auto mb-24 max-w-4xl px-6 text-center">

        <h2 className="text-[#005c5c] font-black text-5xl md:text-7xl uppercase">
          Why Use
        </h2>

        <h3 className="mt-2 text-[#ff7f73] font-black text-6xl md:text-8xl uppercase leading-none">
          waste less
        </h3>

      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl min-h-[700px] px-6">

        {/* Left Benefits */}
        <div className="absolute left-10 top-40 hidden lg:block space-y-28">

          <div>
            <h4 className="max-w-[260px] text-[#005c5c] font-black text-xl md:text-2xl leading-snug tracking-tight">
              ENJOY GOOD FOOD
              <br />
              AT ½ PRICE OR LESS
            </h4>
          </div>

          <div>
            <h4 className="max-w-[280px] text-[#005c5c] font-black text-xl md:text-2xl leading-snug tracking-tight">
              HELP THE ENVIRONMENT
              <br />
              BY REDUCING FOOD WASTE
            </h4>
          </div>

        </div>

        {/* Right Benefits */}
        <div className="absolute right-10 top-40 hidden lg:block space-y-28 text-right">

          <div>
            <h4 className="ml-auto max-w-[240px] text-[#005c5c] font-black text-xl md:text-2xl leading-snug tracking-tight">
              RESCUE FOOD
              <br />
              NEAR YOU
            </h4>
          </div>

          <div>
            <h4 className="ml-auto max-w-[300px] text-[#005c5c] font-black text-xl md:text-2xl leading-snug tracking-tight">
              TRY SOMETHING NEW
              <br />
              FROM LOCAL CAFES
            </h4>
          </div>

        </div>

        {/* Center Image */}
        <div className="relative flex justify-center -mt-24 md:-mt-32">

          <Image
            src="/images/food-rescue.png"
            alt="Food Bag"
            width={700}
            height={700}
            className="w-full max-w-[700px] h-auto object-contain"
          />

        </div>
      </div>

      {/* Running Text */}
      <Marquee />

    </section>
  );
}