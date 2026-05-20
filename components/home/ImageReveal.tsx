export default function ImageReveal() {
  return (
    <section className="bg-[#006c67]">

      {/* RUNNING TEXT */}
      <div className="overflow-hidden whitespace-nowrap py-6">
        <div className="flex gap-16 text-white text-5xl font-black uppercase animate-marquee">
          <span>KRISPY KREME</span>
          <span>ALDI</span>
          <span>GREGGS</span>
          <span>MORRISONS</span>
          <span>STARBUCKS</span>
          <span>BURGER KING</span>

          {/* duplicate biar looping */}
          <span>KRISPY KREME</span>
          <span>ALDI</span>
          <span>GREGGS</span>
          <span>MORRISONS</span>
          <span>STARBUCKS</span>
          <span>BURGER KING</span>
        </div>
      </div>

      {/* IMAGE */}
      <div className="relative z-0">
        <img
          src="/images/food-rescue.jpg"
          alt=""
          className="
            w-full
            h-[85vh]
            object-cover
          "
        />
      </div>

      {/* SECTION YANG NAIK MENUTUP */}
      <section
        className="
          relative
          z-10
          bg-[#f6f1ef]
          rounded-t-[48px]
          -mt-24
          pt-32
          min-h-screen
        "
      >
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-6xl font-black text-[#006c67]">
            Save food together
          </h2>

          <p className="mt-6 text-xl text-gray-600 max-w-2xl">
            Reduce food waste through modern rescue systems.
          </p>

        </div>
      </section>

    </section>
  );
}