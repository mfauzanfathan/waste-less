"use client"

import FadeUp from "@/components/animation/FadeUp"
import { useTranslations } from "next-intl"

export default function Awareness() {

  const t = useTranslations("Awareness")

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">

        {/* Heading */}
        <div className="grid md:grid-cols-12 gap-10 items-end mb-20">

          <div className="md:col-span-7">
            
            <FadeUp>
              <span className="uppercase tracking-[0.2em] text-sm text-secondary font-semibold">
                {t("label")}
              </span>
            </FadeUp>

            <FadeUp delay={0.2}>
              <h2 className="mt-5 text-5xl md:text-7xl leading-[1.1] font-display text-primary text-balance">
                {t("title")}
              </h2>
            </FadeUp>
          </div>

          <div className="md:col-span-5">
            <FadeUp delay={0.4}>
              <p className="text-lg leading-relaxed text-on-surface-variant">
                {t("description")}
              </p>
            </FadeUp>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Card 1 */}
          <div className="group bg-surface-container-low rounded-[32px] p-10 md:p-12 hover:bg-primary transition-all duration-500 hover:-translate-y-2">

            <div className="text-primary group-hover:text-white transition-colors duration-500">

              <div className="text-6xl md:text-8xl font-display leading-none mb-6">
                <FadeUp delay={0.6}>
                  {t("card1.number")}
                </FadeUp>
              </div>

              <FadeUp delay={0.8}>
                <h3 className="text-2xl font-semibold mb-4">
                  {t("card1.title")}
                </h3>
              </FadeUp>

              <FadeUp delay={1.0}>
                <p className="opacity-80 leading-relaxed">
                  {t("card1.description")}
                </p>
              </FadeUp>

            </div>
          </div>

          {/* Card 2 */}
          <div className="group bg-surface-container-low rounded-[32px] p-10 md:p-12 hover:bg-secondary transition-all duration-500 hover:-translate-y-2">

            <div className="text-primary group-hover:text-white transition-colors duration-500">

              <div className="text-6xl md:text-8xl font-display leading-none mb-6">
                <FadeUp delay={0.8}>
                  {t("card2.number")}
                </FadeUp>
              </div>

              <FadeUp delay={1.0}>
                <h3 className="text-2xl font-semibold mb-4">
                  {t("card2.title")}
                </h3>
              </FadeUp>

              <FadeUp delay={1.2}>
                <p className="opacity-80 leading-relaxed">
                  {t("card2.description")}
                </p>
              </FadeUp>

            </div>
          </div>

          {/* Card 3 */}
          <div className="group bg-surface-container-low rounded-[32px] p-10 md:p-12 hover:bg-[#1A3C34] transition-all duration-500 hover:-translate-y-2">

            <div className="text-primary group-hover:text-white transition-colors duration-500">

              <div className="text-6xl md:text-8xl font-display leading-none mb-6">
                <FadeUp delay={1.0}>
                  {t("card3.number")}
                </FadeUp>
              </div>

              <FadeUp delay={1.2}>
                <h3 className="text-2xl font-semibold mb-4">
                  {t("card3.title")}
                </h3>
              </FadeUp>

              <FadeUp delay={1.4}>
                <p className="opacity-80 leading-relaxed">
                  {t("card3.description")}
                </p>
              </FadeUp>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}