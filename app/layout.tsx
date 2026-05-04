import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Open Hardware Marketplace",
  description: "Marketplace for open-source hardware designs and components. Connect with manufacturers and buyers."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2bb4cf70-e1b6-44b5-b621-90c12423566c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
