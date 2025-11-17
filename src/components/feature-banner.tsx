import { Cpu, Building2, ShieldCheck, MonitorSmartphone, Users } from "lucide-react";
import { Feature } from "./feature";

export default function FeatureBanner() {
  return (
    <Feature.Root>
      <Feature.Card>
        <Feature.Icon icon={Cpu} />
        <Feature.Text
          title="Eficiência"
          description="Tecnologia inteligente para otimizar recursos e entregar o máximo desempenho."
        />
      </Feature.Card>
      <Feature.Card>
        <Feature.Icon icon={Building2} />
        <Feature.Text
          title="Inovação"
          description="Projetos modernos que unem design, tecnologia e bem-estar."
        />
      </Feature.Card>
      <Feature.Card>
        <Feature.Icon icon={ShieldCheck} />
        <Feature.Text
          title="Confiança"
          description="Compromisso com qualidade, segurança e transparência em todas as etapas."
        />
      </Feature.Card>

      <Feature.Card>
        <Feature.Icon icon={MonitorSmartphone} />
        <Feature.Text
          title="Digital"
          description="Soluções tecnológicas que elevam a interação e melhoram a jornada do usuário."
        />
      </Feature.Card>

      <Feature.Card>
        <Feature.Icon icon={Users} />
        <Feature.Text
          title="Suporte"
          description="Equipe sempre próxima, pronta para entender e atender cada necessidade."
        />
      </Feature.Card>
    </Feature.Root>
  )
}
