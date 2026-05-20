import FadeUp from "@/components/animation/FadeUp"


export default function Impact() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-primary text-white">

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary-fixed/20 blur-[160px] rounded-full"></div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-16">

        {/* Heading */}
        <div className="max-w-4xl">

          <FadeUp>
            <span className="uppercase tracking-[0.2em] text-sm text-primary-fixed font-semibold">
              Why Food Rescue Matters
            </span>
          </FadeUp>

          <FadeUp delay={0.2}>
            <h2 className="mt-6 text-5xl md:text-7xl leading-[1.05] font-display text-balance">
              Small actions can change the future of our food system.
            </h2>
          </FadeUp>

          <FadeUp delay={0.4}>
            <p className="mt-8 text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl">
              Food waste affects the environment, communities,
              and millions of people facing food insecurity every day.
              By joining the movement, we create a more sustainable future together.
            </p>
          </FadeUp>

        </div>

        {/* Cards */}
        <div className="mt-20 grid md:grid-cols-3 gap-6">

          {/* Card */}
          <div className="rounded-[36px] bg-white/10 backdrop-blur-2xl border border-white/10 p-8 hover:bg-white/15 transition-all duration-500">

            
            <div className="w-14 h-14 rounded-2xl bg-primary-fixed/20 flex items-center justify-center text-2xl">
              <FadeUp delay={0.4}>
              🌍
              </FadeUp>
            </div>

            <FadeUp delay={0.6}>
              <h3 className="mt-8 text-3xl font-display">
                Protect The Planet
              </h3>
            </FadeUp>

            
            <FadeUp delay={0.8}>
              <p className="mt-5 text-white/70 leading-relaxed">
                Reducing food waste helps lower greenhouse gas emissions,
                conserve water, and reduce unnecessary landfill waste.
              </p>
            </FadeUp>

          </div>

          {/* Card */}
          <div className="rounded-[36px] bg-white/10 backdrop-blur-2xl border border-white/10 p-8 hover:bg-white/15 transition-all duration-500">

            
            <div className="w-14 h-14 rounded-2xl bg-primary-fixed/20 flex items-center justify-center text-2xl">
              <FadeUp delay={0.4}>
              🤝
              </FadeUp>
            </div>

            <FadeUp delay={0.6}>
              <h3 className="mt-8 text-3xl font-display">
                Support Communities
              </h3>
            </FadeUp>

            <FadeUp delay={0.8}>
              <p className="mt-5 text-white/70 leading-relaxed">
                Surplus food can still nourish families,
                shelters, and local communities that need it most.
              </p>
            </FadeUp>

          </div>

          {/* Card */}
          <div className="rounded-[36px] bg-white/10 backdrop-blur-2xl border border-white/10 p-8 hover:bg-white/15 transition-all duration-500">

            <div className="w-14 h-14 rounded-2xl bg-primary-fixed/20 flex items-center justify-center text-2xl">
              <FadeUp delay={0.4}>
                ♻️
              </FadeUp>
            </div>

            <FadeUp delay={0.6}>
              <h3 className="mt-8 text-3xl font-display">
                Build Better Habits
              </h3>
            </FadeUp>

            <FadeUp delay={0.8}>
              <p className="mt-5 text-white/70 leading-relaxed">
                Every rescued meal encourages more conscious consumption
                and a healthier relationship with food systems.
              </p>
            </FadeUp>

          </div>

        </div>

        {/* Bottom Quote */}
        <div className="mt-24 text-center max-w-4xl mx-auto">
          
          <FadeUp delay={0.6}>
            <p className="text-2xl md:text-4xl leading-relaxed font-display text-white/90">
              “Food rescue is not just about saving meals —
              it’s about redefining how we value resources,
              people, and our planet.”
            </p>
          </FadeUp>

        </div>

      </div>
    </section>
  )
}