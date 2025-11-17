import type { Metadata } from "next"

import "./globals.css"
import MenuNav from "@/components/main-menu"
import MainMenu from "@/components/main-menu"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import Banner from "@/components/banner/banner"
import Fotter from "@/components/footer"
import Footer from "@/components/footer"
import Logo from "@/components/logo/logo"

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
          <Logo />
          <MainMenu />
          <AnimatedThemeToggler />
        </div>
        {children}
        <Footer />
      </body>
    </html>
  )
}
