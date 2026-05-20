import "../globals.css"

import { Inter, Playfair_Display } from "next/font/google"

import SmoothScroll from "@/components/providers/SmoothScroll"

import { NextIntlClientProvider } from "next-intl"
import { getMessages } from "next-intl/server"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
})

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {

  const { locale } = await params

  const messages = await getMessages({ locale })

  return (
    <html
      lang={locale}
      className="scroll-smooth"
    >
      <body
        className={`
          ${inter.variable}
          ${playfair.variable}
          bg-background
          text-on-background
          antialiased
          overflow-x-hidden
        `}
      >
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
        >
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}