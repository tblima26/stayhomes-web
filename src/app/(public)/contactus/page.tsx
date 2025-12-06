import Header from "@/components/banner/header"
import { Contact } from "@/components/contact"
import MapsElement from "@/components/contact/google-maps-element"

export default function ContactUs() {
  return (
    <div className="w-full mb-[2rem] sm:mb-[10rem]">
      <Header title="Contatos" />
      <div className="flex flex-col items-center justify-center gap-y-5 sm:gap-y-8 xl:gap-y-10">
        <Contact.Root>
          <Contact.Card className="dark:bg-slate-600 ">
            card1
          </Contact.Card>
          <Contact.Card className="dark:bg-slate-600">
            card1
          </Contact.Card>
          <Contact.Card className=" bg-slate-900 text-white dark:bg-white dark:text-slate-900">
            card1
          </Contact.Card>
        </Contact.Root>
        <MapsElement />
      </div>
    </div>
  )
}
