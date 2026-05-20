"use client"

import Image from "next/image"
import {
  Leaf,
  Users,
  Building2,
} from "lucide-react"

import { useTranslations } from "next-intl"

export default function Mission() {

  const t = useTranslations("Mission")

  return (

    <section className="py-24 md:py-32 bg-white overflow-hidden">

      <div className="max-w-[1280px] mx-auto px-5 md:px-16">

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image */}
          <div className="relative">

            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary-fixed blur-3xl rounded-full opacity-40"></div>

            <div className="relative rounded-[40px] overflow-hidden shadow-2xl">

              <Image
                src="/images/mission-3.png"
                alt="Mission"
                width={800}
                height={1000}
                className="w-full h-[650px] object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

            </div>

          </div>

          {/* Content */}
          <div>

            <span className="uppercase tracking-[0.2em] text-sm text-secondary font-semibold">
              {t("label")}
            </span>

            <h2 className="mt-5 text-5xl md:text-6xl leading-[1.1] font-display text-primary text-balance">
              {t("title")}
            </h2>

            <p className="mt-8 text-lg leading-relaxed text-on-surface-variant">
              {t("description")}
            </p>

            {/* Features */}
            <div className="mt-12 space-y-8">

              {/* Item */}
              <div className="flex gap-5">

                <div className="w-14 h-14 rounded-2xl bg-primary-fixed flex items-center justify-center flex-shrink-0">
                  <Leaf className="text-primary" size={26} />
                </div>

                <div>

                  <h3 className="text-2xl font-semibold text-primary">
                    {t("feature1.title")}
                  </h3>

                  <p className="mt-2 text-on-surface-variant leading-relaxed">
                    {t("feature1.description")}
                  </p>

                </div>

              </div>

              {/* Item */}
              <div className="flex gap-5">

                <div className="w-14 h-14 rounded-2xl bg-primary-fixed flex items-center justify-center flex-shrink-0">
                  <Users className="text-primary" size={26} />
                </div>

                <div>

                  <h3 className="text-2xl font-semibold text-primary">
                    {t("feature2.title")}
                  </h3>

                  <p className="mt-2 text-on-surface-variant leading-relaxed">
                    {t("feature2.description")}
                  </p>

                </div>

              </div>

              {/* Item */}
              <div className="flex gap-5">

                <div className="w-14 h-14 rounded-2xl bg-primary-fixed flex items-center justify-center flex-shrink-0">
                  <Building2 className="text-primary" size={26} />
                </div>

                <div>

                  <h3 className="text-2xl font-semibold text-primary">
                    {t("feature3.title")}
                  </h3>

                  <p className="mt-2 text-on-surface-variant leading-relaxed">
                    {t("feature3.description")}
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  )
}