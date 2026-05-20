export default function Future() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36 bg-surface">

      {/* Background Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary-fixed/20 blur-[160px] rounded-full"></div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-16">

        {/* Header */}
        <div className="text-center max-w-4xl mx-auto">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-secondary-container text-on-secondary-container text-xs uppercase tracking-[0.2em] font-semibold">
            Coming Soon
          </div>

          <h2 className="mt-8 text-5xl md:text-7xl leading-[1.05] font-display text-primary text-balance">
            The future of food rescue intelligence.
          </h2>

          <p className="mt-8 text-lg md:text-xl text-on-surface-variant leading-relaxed">
            A next-generation ecosystem connecting businesses,
            communities, and real-time food redistribution through
            intelligent technology.
          </p>

        </div>

        {/* Dashboard Mockup */}
        <div className="mt-24 relative">

          {/* Main Glass Container */}
          <div className="relative rounded-[50px] border border-black/5 bg-white/60 backdrop-blur-2xl shadow-[0_30px_120px_rgba(0,0,0,0.08)] overflow-hidden">

            {/* Top Bar */}
            <div className="flex items-center gap-2 px-6 py-5 border-b border-black/5">

              <div className="w-3 h-3 rounded-full bg-red-300"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
              <div className="w-3 h-3 rounded-full bg-green-300"></div>

            </div>

            {/* Content */}
            <div className="grid lg:grid-cols-12 gap-8 p-8 md:p-12">

              {/* Left */}
              <div className="lg:col-span-7 space-y-6">

                {/* Graph */}
                <div className="rounded-[32px] bg-primary text-white p-8 h-[320px] flex flex-col justify-between overflow-hidden relative">

                  <div className="relative z-10">

                    <div className="uppercase tracking-[0.2em] text-xs text-white/60">
                      Rescue Analytics
                    </div>

                    <h3 className="mt-3 text-3xl font-display">
                      Real-time food redistribution tracking.
                    </h3>

                  </div>

                  {/* Fake Graph */}
                  <div className="relative z-10 flex items-end gap-3 h-32">

                    <div className="w-full h-[25%] rounded-t-xl bg-primary-fixed/40"></div>
                    <div className="w-full h-[40%] rounded-t-xl bg-primary-fixed/50"></div>
                    <div className="w-full h-[60%] rounded-t-xl bg-primary-fixed/60"></div>
                    <div className="w-full h-[85%] rounded-t-xl bg-primary-fixed/80"></div>
                    <div className="w-full h-full rounded-t-xl bg-primary-fixed"></div>

                  </div>

                  {/* Glow */}
                  <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary-fixed/30 blur-[100px] rounded-full"></div>

                </div>

                {/* Bottom Cards */}
                <div className="grid md:grid-cols-2 gap-6">

                  <div className="rounded-[32px] bg-surface-container-low p-8 border border-black/5">

                    <div className="text-5xl font-display text-primary">
                      24/7
                    </div>

                    <div className="mt-3 text-on-surface-variant">
                      Live monitoring of surplus food streams.
                    </div>

                  </div>

                  <div className="rounded-[32px] bg-surface-container-low p-8 border border-black/5">

                    <div className="text-5xl font-display text-primary">
                      AI
                    </div>

                    <div className="mt-3 text-on-surface-variant">
                      Intelligent matching between supply and demand.
                    </div>

                  </div>

                </div>

              </div>

              {/* Right */}
              <div className="lg:col-span-5 space-y-6">

                {/* Card */}
                <div className="rounded-[32px] bg-surface-container-low p-8 border border-black/5">

                  <div className="flex items-center justify-between">

                    <div>
                      <div className="uppercase tracking-[0.2em] text-xs text-secondary">
                        Communities
                      </div>

                      <div className="mt-2 text-5xl font-display text-primary">
                        10k+
                      </div>
                    </div>

                    <div className="w-16 h-16 rounded-2xl bg-primary/10"></div>

                  </div>

                </div>

                {/* Card */}
                <div className="rounded-[32px] bg-surface-container-low p-8 border border-black/5">

                  <div className="uppercase tracking-[0.2em] text-xs text-secondary">
                    Future Features
                  </div>

                  <div className="mt-6 space-y-4">

                    <div className="flex items-center justify-between">
                      <span>Smart Distribution</span>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span>Carbon Tracking</span>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span>AI Prediction</span>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span>Community Rescue Hub</span>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>

                  </div>

                </div>

                {/* Card */}
                <div className="rounded-[32px] bg-primary text-white p-8 relative overflow-hidden">

                  <div className="relative z-10">

                    <div className="uppercase tracking-[0.2em] text-xs text-white/60">
                      Launching Soon
                    </div>

                    <h3 className="mt-4 text-3xl font-display leading-tight">
                      Join the waitlist for early access.
                    </h3>

                    <button className="mt-8 px-6 py-3 rounded-full bg-white text-primary font-semibold hover:scale-105 transition-transform">
                      Join Waitlist
                    </button>

                  </div>

                  <div className="absolute bottom-0 right-0 w-48 h-48 bg-primary-fixed/30 blur-[90px] rounded-full"></div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}