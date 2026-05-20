export default function Community() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36 bg-secondary text-white">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary-fixed/20 blur-[160px] rounded-full"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 text-center">

        {/* Small Label */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl text-xs uppercase tracking-[0.2em] font-semibold">
          Join The Movement
        </div>

        {/* Heading */}
        <h2 className="mt-8 text-5xl md:text-7xl leading-[1.05] font-display text-balance">
          Together, we can rescue more than food.
        </h2>

        {/* Description */}
        <p className="mt-8 text-lg md:text-xl text-white/70 leading-relaxed max-w-3xl mx-auto">
          Every rescued meal represents hope, sustainability,
          and a step toward a more responsible future for our planet.
        </p>

        {/* Form */}
        <div className="mt-14 max-w-2xl mx-auto">

          <form className="flex flex-col md:flex-row gap-4">

            <input
              type="email"
              placeholder="Enter your email"
              className="
                flex-1
                rounded-full
                border
                border-white/10
                bg-white/10
                backdrop-blur-xl
                px-7
                py-5
                text-white
                placeholder:text-white/40
                outline-none
                focus:border-white/30
              "
            />

            <button
              className="
                rounded-full
                bg-white
                text-primary
                px-8
                py-5
                font-semibold
                hover:scale-105
                transition-transform
              "
            >
              Join Waitlist
            </button>

          </form>

        </div>

      </div>
    </section>
  )
}