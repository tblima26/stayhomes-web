import Header from "@/components/banner/header"
import { Contact } from "@/components/contact"
import ContactForm from "@/components/contact/contact-form"
import MapsElement from "@/components/contact/google-maps-element"
import { Separator } from "@/components/ui/separator"
import { Mail, MapPin, MessageCircle } from "lucide-react"

export default function ContactUs() {
  return (
    <div className="w-full mb-[2rem] sm:mb-[10rem]">
      <Header title="Contatos" />
      <div className="flex flex-col items-center justify-center gap-y-5 sm:gap-y-8 xl:gap-y-10">
        <Contact.Root>
          <Contact.Card className="bg-slate-100 dark:bg-slate-800">
            <Contact.Icon icon={Mail} />
            <Contact.Title>Email</Contact.Title>
            <Contact.Description>
              Envie sua mensagem e retornaremos o mais rápido possível, com toda
              atenção necessária.
            </Contact.Description>
          </Contact.Card>
          <Contact.Card className="bg-slate-200 dark:bg-slate-700">
            <Contact.Icon icon={MessageCircle} />
            <Contact.Title>WhatsApp</Contact.Title>
            <Contact.Description>
              Atendimento ágil para empresas que precisam de resposta imediata e
              suporte direto.
            </Contact.Description>
          </Contact.Card>
          <Contact.Card className="bg-slate-300 dark:bg-slate-600">
            <Contact.Icon icon={MapPin} />
            <Contact.Title>Localização</Contact.Title>
            <Contact.Description>
              Encontre nossas unidades e escolha o endereço mais próximo de
              você.
            </Contact.Description>
          </Contact.Card>
        </Contact.Root>
        <MapsElement />
        <ContactForm />
        
      </div>
    </div>
  )
}
