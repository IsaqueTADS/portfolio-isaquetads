import type { Metadata, Viewport } from "next"
import { Big_Shoulders, Schibsted_Grotesk } from "next/font/google"

import { cn } from "@/lib/utils"
import "./globals.css"

const display = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-condensed",
  adjustFontFallback: false,
})

const body = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
})

const description =
  "Portfólio de Isaque Rodrigues, desenvolvedor Full Stack especializado em TypeScript, React e Node.js."

export const metadata: Metadata = {
  title: "Isaque Rodrigues | Desenvolvedor Full Stack",
  description,
  metadataBase: new URL("https://portfolio.isaque.dev.br"),
  openGraph: {
    title: "Isaque Rodrigues | Desenvolvedor Full Stack",
    description,
    locale: "pt_BR",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/favicons/favicon-isaque-portfolio-light.png",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicons/favicon-isaque-portfolio-dark.png",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: "#2a36c9",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={cn(display.variable, body.variable)}>
      <body>{children}</body>
    </html>
  )
}
