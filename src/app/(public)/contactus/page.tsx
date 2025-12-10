import Header from "@/components/banner/header"
import { Contact } from "@/components/contact/contact-element"
import ContactForm from "@/components/contact/contact-element/contact-form"
import MapsElement from "@/components/contact/google-maps-element"
import { Information } from "@/components/contact/information"
import { Separator } from "@/components/ui/separator"

import { Globe, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react"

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
        <div className="grid grid-cols-2 xl:grid-cols-3 shadow-2xl xl:-translate-y-1/4 
        bg-background w-[22rem] md:w-[43rem] xl:w-[80rem]">
          <ContactForm />
          <div className="col-span-2 xl:col-span-1 bg-slate-900 font-poppins">
            <Information.Root>
              <Information.Title>Inoformações de Contato</Information.Title>
              <Information.Link link="https://wa.me/5561981797054" icon={Phone}>
                (61) 98179 7054
              </Information.Link>
              <Information.Link
                link="mailto:contato@empresa.com.br"
                icon={Mail}
              >
                contato@empresa.com.br
              </Information.Link>
              <Information.Link link="https://www.empresa.com.br" icon={Globe}>
                www.empresa.com.br
              </Information.Link>
              <Separator orientation="horizontal" className="hidden xl:block" />
              <Information.SocialGroup>
                <Information.Social
                  icon={Instagram}
                  link="https://www.instagram.com/fisiokarolsalmona/"
                />
                <Information.Social
                  icon={Instagram}
                  link="https://www.instagram.com/fisiokarolsalmona/"
                />
                <Information.Social
                  icon={Instagram}
                  link="https://www.instagram.com/fisiokarolsalmona/"
                />
                <Information.Social
                  icon={Instagram}
                  link="https://www.instagram.com/fisiokarolsalmona/"
                />
              </Information.SocialGroup>
            </Information.Root>
          </div>
        </div>
      </div>
    </div>
  )
}
