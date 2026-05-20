"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

import Link from "next/link"
import { useLocale } from "next-intl"

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)

  const locale = useLocale()

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }

  }, [])

  return (

    <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 pt-4">

      <div
        className={`max-w-[1280px] mx-auto transition-all duration-500 rounded-2xl ${
          scrolled
            ? "bg-white/70 backdrop-blur-2xl border border-white/20 shadow-xl"
            : "bg-transparent"
        }`}
      >

        <div className="flex items-center justify-between px-5 md:px-6 py-4">

          {/* Logo */}
          <div
            className={`text-xl md:text-2xl font-display transition-colors duration-500 ${
              scrolled ? "text-primary" : "text-white"
            }`}
          >
            Waste Less
          </div>

          {/* Desktop Menu */}
          <div
            className={`hidden md:flex items-center gap-8 transition-colors duration-500 ${
              scrolled ? "text-primary" : "text-white"
            }`}
          >

            <a
              href="#"
              className="hover:opacity-70 transition-opacity"
            >
              The Problem
            </a>

            <a
              href="#"
              className="hover:opacity-70 transition-opacity"
            >
              Mission
            </a>

            <a
              href="#"
              className="hover:opacity-70 transition-opacity"
            >
              Stories
            </a>

            {/* Language Switcher */}
            <div
              className={`
                flex items-center rounded-full p-1 transition-all duration-300
                ${
                  scrolled
                    ? "bg-primary/10 border border-primary/10"
                    : "bg-white/10 border border-white/10 backdrop-blur-md"
                }
              `}
            >

              <Link
                href="/en"
                className={`
                  px-4 py-2 rounded-full text-sm transition-all duration-300
                  ${
                    locale === "en"
                      ? "bg-primary text-white"
                      : scrolled
                        ? "text-primary"
                        : "text-white"
                  }
                `}
              >
                EN
              </Link>

              <Link
                href="/id"
                className={`
                  px-4 py-2 rounded-full text-sm transition-all duration-300
                  ${
                    locale === "id"
                      ? "bg-primary text-white"
                      : scrolled
                        ? "text-primary"
                        : "text-white"
                  }
                `}
              >
                ID
              </Link>

            </div>

            

          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className={`md:hidden transition-colors duration-500 ${
              scrolled ? "text-primary" : "text-white"
            }`}
          >
            {mobileMenu ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            mobileMenu
              ? "max-h-[400px] opacity-100 pb-6"
              : "max-h-0 opacity-0"
          }`}
        >

          <div className="flex flex-col gap-5 px-5 pt-2">

            <a
              href="#"
              className={`transition-colors duration-500 ${
                scrolled ? "text-primary" : "text-white"
              }`}
            >
              The Problem
            </a>

            <a
              href="#"
              className={`transition-colors duration-500 ${
                scrolled ? "text-primary" : "text-white"
              }`}
            >
              Mission
            </a>

            <a
              href="#"
              className={`transition-colors duration-500 ${
                scrolled ? "text-primary" : "text-white"
              }`}
            >
              Stories
            </a>

            <div className="flex gap-3">

              {/* Mobile Language Switcher */}
              <Link
                href={locale === "en" ? "/id" : "/en"}
                className={`
                  flex-1
                  text-center
                  py-3
                  rounded-full
                  border
                  transition-all
                  duration-300
                  ${
                    scrolled
                      ? "border-primary/20 text-primary"
                      : "border-white/20 text-white"
                  }
                `}
              >
                {locale === "en" ? "ID" : "EN"}
              </Link>

              

            </div>

          </div>

        </div>

      </div>

    </nav>

  )
}