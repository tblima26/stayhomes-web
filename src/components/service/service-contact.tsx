import { PhoneCall } from "lucide-react"
import { Button } from "../ui/button"
import Link from "next/link"

export default function ServiceContact() {
  return (
    <div
      className="w-full h-auto flex justify-center mt-10 bg-linear-to-r shadow-2xl
      from-slate-700 dark:from-slate-800 dark:to-emerald-800 to-emerald-600"
    >
      <div className=" flex justify-center w-[22rem] sm:w-[50rem]">
        <img
          src="/images/service/mulher.png"
          alt="foto"
          className="h-[18rem] w-auto object-cover"
        />
        <div className="flex flex-col items-center justify-around w-">
          <div
            className="font-montserrat text-[1rem] text-white font-semibold flex flex-col items-center justify-center
            sm:text-4xl"
          >
            <p>Precisa de Hotel?</p>
            <p>Somos a Solução!</p>
          </div>
          <div className=" font-poppins text-[0.7rem] sm:text-base text-white text-center">
            Pronto para viver com mais conforto do que imaginava? Fale conosco e
            descubra uma nova forma de morar.
          </div>
          <div className="flex flex-col gap-4 gapx sm:flex-row items-center justify-around text-[0.9rem] sm:text-xl text-white">
            <div className="flex space-x-2 items-center">
              <PhoneCall />
              <p className="font-semibold">(61) 99999-9999</p>
            </div>
            <p className="">ou...</p>
            <div>
              <Button asChild>
                <Link href="/contactus">Entre em Contato</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
