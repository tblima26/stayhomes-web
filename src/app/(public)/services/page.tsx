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
  Sparkles,
  Wallet,
  Waves,
  Wifi,
  Wrench,
} from "lucide-react"

export default function Services() {
  return (
    <div className="w-full">      
      <div className="mx-[1rem] sm:mx-[15rem] md:mx-[25rem] flex flex-col my-6 items-center justify-center">
        <div className="font-cinzel text-3xl sm:text-5xl p-5">
          Nossos Serviços
        </div>
        <div className="text-justify indent-5 font-poppins mx-[1rem] sm:mx-[5rem] md:mx-[15rem]">
          A StayHomes entrega conforto completo para executivos em viagem. As
          casas chegam prontas para morar, com automação total, carro elétrico
          incluso e assistência diária para compras e refeições. O morador só
          precisa entrar e viver.
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 mx-[1rem] sm:mx-[15rem] md:mx-[25rem] gap-5">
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
      <div className="w-full flex items-center justify-center my-8">
        <div className=" w-[20rem] sm:w-[40rem] md:w-[50rem] flex flex-col p-6 border-2 justify-center rounded-2xl shadow-2xl font-poppins">
          <div className="flex gap-3 text-xl font-lato ">
            <p className="font-bold ">
              <Sparkles className="fill-current" />
            </p>
            <p>Perguntas Frequentes</p>
          </div>
          <Separator className="my-6" />
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="space-y-3">
              <AccordionTrigger className="py-3">
                Preciso assinar contrato para alugar uma casa da StayHomes?
              </AccordionTrigger>
              <AccordionContent className="text-justify" >
                <p>
                  Sim. Trabalhamos com contrato formal para garantir total
                  transparência e segurança para a empresa contratante e para o
                  morador.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="space-y-3">
              <AccordionTrigger className="py-3">
                Quais custos estão incluídos no valor do aluguel?
              </AccordionTrigger>
              <AccordionContent className="text-justify">
                <p>
                  Todos os principais custos estão inclusos: energia, internet,
                  manutenção, limpeza e uso do carro elétrico.
                </p>
                <p>Não há contas extras mensais comuns para o morador.</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="space-y-3">
              <AccordionTrigger className="py-3">
                Como funciona o carro elétrico?
              </AccordionTrigger>
              <AccordionContent className="text-justify">
                <p>
                  O carro faz parte da locação: ele já estará carregado quando
                  você chegar e a recarga é realizada pela StayHomes. Você só
                  precisa dirigir quando precisar.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="space-y-3">
              <AccordionTrigger className="py-3">
                Posso pedir serviços como compras, comida ou limpeza?
              </AccordionTrigger>
              <AccordionContent className="text-justify">
                <p>
                  Sim! Temos um atendimento diário para pedidos: você pode
                  solicitar compras, refeições ou outros serviços via app, voz
                  ou telefone.
                </p>
                <p>Cuidamos de tudo para você.</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="space-y-3">
              <AccordionTrigger className="py-3">
                E se eu precisar sair antes do final do contrato?
              </AccordionTrigger>
              <AccordionContent className="text-justify">
                <p>
                  Depende dos termos acordados no seu contrato. Entre em contato
                  com nosso time para explicarmos as opções de rescisão, aviso
                  prévio e possíveis taxas.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="space-y-3">
              <AccordionTrigger className="py-3">
                As casas são 100% automatizadas?
              </AccordionTrigger>
              <AccordionContent className="text-justify">
                <p>
                  Sim. Todas as casas da StayHomes têm automação completa:
                  controle de luz, ar condicionado, cortinas, áudio, televisão e
                  muito mais.
                </p>
                <p>
                  Tudo pode ser controlado por voz ou celular para garantir
                  conforto total.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  )
}
