import Link from "next/link"
import { Button } from "../ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet"

export default function LogoDrower() {
  return (
    <div>
      <div className="block sm:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <button className="flex items-center justify-center gap-3">
              <img src="/logo/stayhomes-ball.png" alt="logo" className="h-9" />
              Menu
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="w-4/5">
            <SheetHeader>
              <SheetTitle className=" py-2.5 px-5">Menu</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col p-3 mx-auto gap-10 items-center h-full w-[16rem]">
              <Link href="/">Home</Link>
              <Link href="/about">Sobre</Link>
              <Link href="/mission">Missão</Link>
              <Link href="/services">Serviços</Link>
              <Link href="/inovation">Inovação & Conforto</Link>
              <Link href="/houses">Hospedagens</Link>
              <Link href="/contactus">Fale Conosco</Link>
            </div>
            <SheetFooter>
              <SheetClose asChild>
                <Button variant="outline">Fechar</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
      <div className="hidden md:block">
        <img src="/logo/stayhomes-ball.png" alt="logo" className="h-9" />
      </div>
    </div>
  )
}
