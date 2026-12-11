import type { Metadata } from "next"
import localFont from "next/font/local"
import { Geist_Mono } from "next/font/google"

import "./globals.css"
import { Providers } from "@/components/providers"
import { BookShell } from "@/components/book-shell"

// Allo carries the same opsz axis Fluid Functionalism animates with weight, plus ROND (roundness).
const allo = localFont({
  src: "../node_modules/allo-font/fonts/webfonts/AlloVariable.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
})
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: { default: "Learn System Design", template: "%s · Learn System Design" },
  description: "System design from first principles: the building blocks, the tradeoffs and the numbers you use at work.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${allo.variable} ${mono.variable} font-sans antialiased`}
      style={{ "--fluid-accent": "light-dark(#7F22FE, #A684FF)" } as React.CSSProperties}
    >
      <body>
        <Providers>
          <BookShell>{children}</BookShell>
        </Providers>
      </body>
    </html>
  )
}
