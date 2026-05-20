"use client";

export default function Marquee() {
  const items = [
    "BREADS",
    "PASTRIES",
    "GROCERIES",
    "SANDWICH",
    "SUSHI",
    "PIZZA",
    "MUFFINS",
    "BURGERS",
    "SALADS",
  ];

  return (
    <div className="relative overflow-hidden border-t border-white/10 bg-[#004b4b] py-5">
      <div className="flex whitespace-nowrap animate-marquee gap-16">
        {[...items, ...items].map((item, index) => (
          <span
            key={index}
            className="text-white font-black text-4xl uppercase tracking-wide"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}