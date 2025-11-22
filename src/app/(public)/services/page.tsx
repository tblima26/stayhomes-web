import Header from "@/components/banner/header"
import { ElementGrid } from "@/components/element-grid"
import ServiceCard from "@/components/service/servuce-card"
import {
  Briefcase,
  Headset,
  Key,
  Map,
  Plug,
  Shield,
  Smartphone,
  Wifi,
} from "lucide-react"

export default function Services() {
  return (
    <div className="w-full mb-[2rem] mb-[10rem]">
      <Header title="Serviços" />
      <div className="grid grid-cols-2 sm:grid-cols-3 border-2 mx-[5rem] sm:mx-[15rem]">
        <ElementGrid.Span1>
          <ServiceCard
            icon={Briefcase}
            img="fixing.png"
            title="Estadia Corporativa"
            text="Hospedagem moderna para equipes em viagens de trabalho, com total praticidade."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Wifi}
            img="fixing.png"
            title="Internet Rápida"
            text="Conexão estável para produtividade e reuniões remotas."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Smartphone}
            img="fixing.png"
            title="Casa Inteligente"
            text="Automação completa controlada pelo celular com conforto e eficiência."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Key}
            img="fixing.png"
            title="Check-in Fácil"
            text="Acesso digital sem espera, ideal para equipes em deslocamento."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Shield}
            img="fixing.png"
            title="Segurança Avançada"
            text="Sistema inteligente que garante tranquilidade para sua equipe."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Plug}
            img="fixing.png"
            title="Energia Eficiente"
            text="Uso otimizado para reduzir custos e manter estabilidade diária."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Headset}
            img="fixing.png"
            title="Suporte Ágil"
            text="Atendimento rápido para qualquer necessidade durante a estadia."
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ServiceCard
            icon={Map}
            img="fixing.png"
            title="Boa Localização"
            text="Imóveis posicionados perto dos principais pontos corporativos."
          />
        </ElementGrid.Span1>
      </div>
    </div>
  )
}
