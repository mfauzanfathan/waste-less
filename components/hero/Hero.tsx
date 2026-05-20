"use client"

import Image from "next/image"
import FadeUp from "@/components/animation/FadeUp"
import Glow from "@/components/background/Glow"
import Parallax from "@/components/animation/Parallax"
import MagneticButton from "@/components/ui/MagneticButton"
import { useTranslations } from "next-intl"

export default function Hero() {

  const t = useTranslations("Hero")

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden flex items-center justify-center noise">

      <Glow />

      <div className="absolute inset-0">

        <Parallax speed={120}>

          <div className="relative w-full h-[120vh]">

            <Image
              src="/images/hero.jpg"
              alt="Hero"
              fill
              priority
              className="
                object-cover
                brightness-[0.75]
                scale-110
              "
            />

          </div>

        </Parallax>

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background"></div>

      </div>

      <div className="relative z-10 text-center px-5 max-w-4xl">

        <FadeUp>
          <h1 className="font-display text-5xl md:text-7xl text-white leading-tight mb-6">
            {t("title")}
          </h1>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed">
            {t("description")}
          </p>
        </FadeUp>

        <div className="flex flex-col md:flex-row gap-4 justify-center">

          <FadeUp delay={0.4}>
            <MagneticButton
              className="
                bg-primary
                text-white
                px-8
                py-4
                rounded-full
                transition-all
                duration-300
                hover:shadow-2xl
                hover:shadow-emerald-500/20
              "
            >
              {t("button1")}
            </MagneticButton>
          </FadeUp>

          <FadeUp delay={0.6}>
            <MagneticButton
              className="
                border
                border-white/20
                bg-white/5
                backdrop-blur-md
                text-white
                px-8
                py-4
                rounded-full
                transition-all
                duration-300
                hover:bg-white/10
              "
            >
              {t("button2")}
            </MagneticButton>
          </FadeUp>

        </div>

      </div>

      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-background to-transparent z-20"></div>

    </section>
  )
}