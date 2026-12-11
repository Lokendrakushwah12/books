import type { Metadata } from "next"
import localFont from "next/font/local"
import { Caveat, Geist_Mono } from "next/font/google"

import "./globals.css"
import { Providers } from "@/components/providers"
import { TopBar } from "@/components/top-bar"

// Allo carries the same opsz axis Fluid Functionalism animates with weight, plus ROND (roundness).
const allo = localFont({
  src: "../node_modules/allo-font/fonts/webfonts/AlloVariable.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
})
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })
// The one accent face: hand lettering on covers and margin notes.
const script = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-script" })

export const metadata: Metadata = {
  title: { default: "Books", template: "%s · Books" },
  description: "Long books cut down to what you use at work, rebuilt from first principles, with interactive figures.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${allo.variable} ${mono.variable} ${script.variable} font-sans antialiased`}
      style={{ "--fluid-accent": "light-dark(#7F22FE, #A684FF)" } as React.CSSProperties}
    >
      <body>
        <Providers>
          <TopBar />
          {children}
        </Providers>
      </body>
    </html>
  )
}
