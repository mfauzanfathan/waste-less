export default function Footer() {
  return (
    <footer className="bg-background border-t border-black/5">

      <div className="max-w-[1280px] mx-auto px-5 md:px-16 py-16">

        <div className="grid md:grid-cols-12 gap-12">

          {/* Left */}
          <div className="md:col-span-5">

            <div className="text-3xl font-display text-primary">
              Food Rescue
            </div>

            <p className="mt-6 text-on-surface-variant leading-relaxed max-w-md">
              Building awareness around food waste through
              storytelling, sustainability, and community-driven action.
            </p>

          </div>

          {/* Links */}
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10">

            <div>

              <div className="uppercase tracking-[0.2em] text-xs text-secondary font-semibold">
                Platform
              </div>

              <div className="mt-5 space-y-4 text-on-surface-variant">

                <a href="#" className="block hover:text-primary transition-colors">
                  About
                </a>

                <a href="#" className="block hover:text-primary transition-colors">
                  Mission
                </a>

                <a href="#" className="block hover:text-primary transition-colors">
                  Stories
                </a>

              </div>

            </div>

            <div>

              <div className="uppercase tracking-[0.2em] text-xs text-secondary font-semibold">
                Resources
              </div>

              <div className="mt-5 space-y-4 text-on-surface-variant">

                <a href="#" className="block hover:text-primary transition-colors">
                  Sustainability
                </a>

                <a href="#" className="block hover:text-primary transition-colors">
                  Reports
                </a>

                <a href="#" className="block hover:text-primary transition-colors">
                  Research
                </a>

              </div>

            </div>

            <div>

              <div className="uppercase tracking-[0.2em] text-xs text-secondary font-semibold">
                Social
              </div>

              <div className="mt-5 space-y-4 text-on-surface-variant">

                <a href="#" className="block hover:text-primary transition-colors">
                  Instagram
                </a>

                <a href="#" className="block hover:text-primary transition-colors">
                  Twitter
                </a>

                <a href="#" className="block hover:text-primary transition-colors">
                  LinkedIn
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-black/5 flex flex-col md:flex-row items-center justify-between gap-5">

          <div className="text-sm text-on-surface-variant">
            © 2026 Food Rescue. All rights reserved.
          </div>

          <div className="flex items-center gap-6 text-sm text-on-surface-variant">

            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-primary transition-colors">
              Terms
            </a>

          </div>

        </div>

      </div>
    </footer>
  )
}