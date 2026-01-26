"use client"

import { AlertTriangle } from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu"
import Link from "next/link"

export default function MainMenu() {
  return (
    <div className="hidden sm:block relative">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/">Home</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/about">Sobre</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/mission">Missão</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/services">Serviços</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Hospedagens</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid grid-cols-2 w-[200px] md:w-[400px] lg:w-[500px] gap-3">
                <NavigationMenuLink
                  asChild
                  className="row-span-4 bg-linear-to-t from-muted/20 to-muted 
                  flex items-center justify-center"
                >
                  <Link href="/"><img src="/logo/stayhomes.png" alt="logo" /></Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild className="bg-neutral-300/90 dark:bg-slate-700/90 flex items-center justify-center">
                  <Link href="/houses/1">Casa 1</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild className="bg-neutral-300/90 dark:bg-slate-700/90 flex items-center justify-center">
                  <Link href="/houses/2">Casa 2</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild className="bg-neutral-300/90 dark:bg-slate-700/90 flex flex-row gap-3 items-center justify-center">
                  <Link href="/houses/3"><AlertTriangle className="text-red-400" /> <span>Em construção</span></Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild className="bg-neutral-300/90 dark:bg-slate-700/90 flex flex-row gap-3 items-center justify-center">
                  <Link href="/houses/4"><AlertTriangle className="text-red-400"/> <span>Em construção</span></Link>
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/contactus">Fale Conosco</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}
