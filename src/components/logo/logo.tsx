import { Button } from "../ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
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
              <SheetTitle className=" py-2.5 px-5">Menu</SheetTitle>
            <div className="p-3 mx-auto items-center h-full w-[16rem]">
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
