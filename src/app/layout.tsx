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
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Restaura o tema salvo antes da pintura, evitando o "flash" de tema claro */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body className="overflow-x-hidden">
        <div
          className="fixed inset-x-0 top-0 z-10 flex justify-between p-4 xl:justify-around
        3xl:px-[10%] backdrop-blur-sm bg-background/20"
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
