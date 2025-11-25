import Header from "@/components/banner/header"
import { ElementGrid } from "@/components/element-grid"
import ServiceContact from "@/components/service/service-contact"
import ServiceCard from "@/components/service/servuce-card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"
import { AccordionTrigger } from "@radix-ui/react-accordion"
import {
  Cpu,
  Headset,
  Leaf,
  Sparkle,
  Sparkles,
  Wallet,
  Waves,
  Wifi,
  Wrench,
} from "lucide-react"

export default function Services() {
  return (
    <div className="w-full mb-[2rem] sm:mb-[10rem]">
      <Header title="Serviços" />
      <div className="mx-[1rem] sm:mx-[15rem] flex flex-col my-6 items-center">
        <div className="font-cinzel text-3xl sm:text-5xl p-5">
          Nossos Serviços
        </div>
        <div className="text-justify indent-5 font-poppins mx-[1rem] sm:mx-[5rem]">
          A StayHomes entrega conforto completo para executivos em viagem. As
          casas chegam prontas para morar, com automação total, carro elétrico
          incluso e assistência diária para compras e refeições. O morador só
          precisa entrar e viver.
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 mx-[1rem] sm:mx-[15rem] gap-5">
        <ElementGrid.Span1>
          <ServiceCard
            icon={Sparkles}
            img="limpeza.jpg"
            title="Limpeza Residencial"
            text="Serviço de limpeza completa, garantindo conforto e bem estar durante toda a estadia."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Headset}
            img="atendimento.jpg"
            title="Atendimento ao Hóspede"
            text="Suporte humano para resolver demandas do dia a dia e facilitar a experiência no imóvel."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Cpu}
            img="automacao-residencial.jpg"
            title="Automação Residencial"
            text="Soluções inteligentes que otimizam iluminação, climatização e segurança do ambiente."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Wallet}
            img="conta-agua.jpg"
            title="Gestão de Custos"
            text="Controle dos gastos gerais do imóvel para manter tudo organizado e previsível."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Waves}
            img="piscina.jpg"
            title="Limpeza da Piscina"
            text="Manutenção da piscina para garantir água sempre limpa, segura e pronta para uso."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Wrench}
            img="manutencao.jpg"
            title="Manutenção Preventiva"
            text="Revisões periódicas que evitam problemas estruturais e garantem o bom funcionamento do imóvel."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Leaf}
            img="jardinagem.jpg"
            title="Jardinagem"
            text="Cuidado com áreas externas, mantendo jardins sempre bonitos e bem tratados."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Wifi}
            img="wifi.jpg"
            title="Internet e Suporte Técnico"
            text="Monitoramento da conexão e assistência rápida para evitar interrupções."
          />
        </ElementGrid.Span1>
      </div>
      <ServiceContact />

      <div className="flex flex-col p-6 border-2 m-8 rounded-2xl shadow-2xl font-poppins">
        <div className="flex gap-3 text-xl font-lato ">
          <p className="font-bold ">
            <Sparkles className="fill-current" />
          </p>
          <p>Perguntas Frequentes</p>
        </div>
        <Separator className="my-6" />
        <Accordion
          type="single"
          collapsible
          defaultValue="null"
          className="flex flex-col text-justify gap-9"
        >
          <AccordionItem value="item-1" className="space-y-3 ">
            <AccordionTrigger>
              Preciso assinar contrato para alugar uma casa da StayHomes?
            </AccordionTrigger>
            <AccordionContent>
              <p>
                Sim. Trabalhamos com contrato formal para garantir total
                transparência e segurança para a empresa contratante e para o
                morador.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="space-y-3">
            <AccordionTrigger>
              Quais custos estão incluídos no valor do aluguel?
            </AccordionTrigger>
            <AccordionContent>
              <p>
                Todos os principais custos estão inclusos: energia, internet,
                manutenção, limpeza e uso do carro elétrico.
              </p>
              <p>Não há contas extras mensais comuns para o morador.</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}
