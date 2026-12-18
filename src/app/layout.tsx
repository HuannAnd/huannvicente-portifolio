import "lenis/dist/lenis.css"
import './styles/globals.css'
import './styles/typography.css'

import localFont from "next/font/local"

import { Montserrat, Syne } from 'next/font/google'

const alteFont = localFont({
  src: [
    {
      path: "./fonts/AlteHaasGroteskRegular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/AlteHaasGroteskBold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-alte",
})

const syne = Syne({
  subsets: ["latin"],
  // style: ["normal"],
  variable: "--font-syne",
  display: "swap" 
})

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "300", "500", "700", "900"],
  style: ["italic", "normal"],
  variable: "--font-montserrat",
})

import Providers from '@/contexts/Providers'

import Cursor from '@/components/Cursor'

export const metadata = {
  title: {
    default: "Portfolio",
    template: "%s | Huann Vicente"
  },
  description: 'Portfolio created by Huann Vicente, with TailwindCSS and Next.js',
  openGraph: {
    title: "Portfolio",
    description: "A different Next.js portfolio approach, simple, conceptive and smart.",
    siteName: "Huann Vicente",
    locale: "pt-BR",
    type: "website"
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} ${alteFont.variable} ${syne.variable} w-screen overflow-x-hidden font-montserrat min-h-screen relative bg-[#050505]`}>
        <Providers>
          {/* <Hamburger /> */}
          <Cursor />
          {children}
        </Providers>
      </body>
    </html >
  )
}
