import "lenis/dist/lenis.css"
import './styles/globals.css'
import './styles/typography.css'

import localFont from "next/font/local"
import { Metadata } from "next"

import Cursor from '@/components/Cursor'
import Providers from '@/contexts/Providers'
import PersonSchema from "@/components/PersonSchema"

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

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL! || "http://localhost:3000"),
  title: {
    default: "Desenvolvedor Fullstack - Huann Vicente",
    template: "%s - Huann Vicente"
  },
  description: 'Focado em micro-interações e interfaces de usuários desenvolvo aplicações há mais de 5 anos.',
  openGraph: {
    title: "Portifólio - Huann Vicente",
    description: "Site criado para mostrar todos os meus projetos criados e desenvolvidos até o momento. Atualmente, conta com 8 repositórios que passaram por mim. &copy; Desenvolvido e Criado por Huann Vicente",
    siteName: "Huann Vicente",
    locale: "pt-BR",
    type: "website"
  },
  authors: [
    {
      name: "Huann Vicente Vasconcelos Silva",
      url: new URL(process.env.NEXT_PUBLIC_SITE_URL! || "http://localhost:3000")
    }
  ]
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
          <PersonSchema />
          <Cursor />
          {children}
        </Providers>
      </body>
    </html >
  )
}
