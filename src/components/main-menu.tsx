"use client"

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
                  <Link href="/">Home Page</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/houses/1">Casa 1</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/houses/2">Casa 2</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/houses/3">Casa 3</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/houses/4">Casa 4</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/houses/5">Casa 5</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/houses/6">Casa 6</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/houses/7">Casa 7</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/houses/8">Casa 8</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/houses/9">Casa 9</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/houses/10">Casa 10</Link>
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
