import "lenis/dist/lenis.css"
import './styles/globals.css'
import './styles/typography.css'

import localFont from "next/font/local"

import Cursor from '@/components/Cursor'
import Providers from '@/contexts/Providers'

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
      <body className={`${alteFont.variable} w-screen overflow-x-hidden font-montserrat min-h-screen relative `}>
        <Providers>
          {/* <Hamburger /> */}
          <Cursor />
          {children}
        </Providers>
      </body>
    </html >
  )
}
