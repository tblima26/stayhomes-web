import type { Metadata } from "next"
import "./globals.css"
import MainMenu from "@/components/main-menu"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import Footer from "@/components/footer"
import LogoDrower from "@/components/logo/logo"

export const metadata: Metadata = {
  title: "Stay Homes",
  description: "Fully automated smart houses for modern living.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <div
          className="w-full flex justify-between p-4 sm:justify-around 
        sm:p-1 fixed z-10 backdrop-blur-sm bg-background/20"
        >
          <LogoDrower />
          <MainMenu />
          <AnimatedThemeToggler />
        </div>
        {children}
        <Footer />
      </body>
    </html>
  )
}
