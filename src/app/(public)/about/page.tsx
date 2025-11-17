import ProgressBar from "@/components/about/progress-bar"
import Header from "@/components/banner/header"
import { ElementGrid } from "@/components/element-grid"
import { Progress } from "@/components/ui/progress"

import Link from "next/link"

export default function About() {
  return (
    <div className="w-full">
      <Header title="Sobre" />
      <ElementGrid.Root>
        <ElementGrid.Span1>
          <div
            className="bg-[url('/images/smarthouse-about.jpg')] rounded-r-3xl sm:rounded-3xl bg-cover bg-top 
          w-full sm:w-[45rem] h-[18rem] sm:h-[35rem] ml-0 sm:ml-[10rem]"
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <div className="flex flex-col mr-[1rem] sm:mr-[20rem] gap-6 sm:gap-10 justify-center h-full">
            <div className="text-base sm:text-6xl font-poppins font-semibold">
              <div className="text-[0.6rem] sm:text-2xl">Sobre nós</div>
              Sempre faremos o nosso melhor!
            </div>
            <div className=" hidden sm:block indent-10 font-poppins text-xl text-justify">
              Na StayHomes, cada detalhe importa. Trabalhamos para criar
              experiências inteligentes, práticas e acolhedoras, oferecendo
              casas modernas que se adaptam ao jeito de viver de cada pessoa.
              Nosso compromisso é unir tecnologia, conforto e eficiência, sempre
              com cuidado, respeito e dedicação. Aqui, fazemos mais do que
              entregar smart houses. Construímos confiança, evoluímos com
              propósito e buscamos constantemente fazer o nosso melhor, todos os
              dias.
            </div>
            <div className="block sm:hidden text-[0.7rem] text-justify indent-4">
              Na StayHomes, cada detalhe importa. Criamos casas inteligentes que
              unem tecnologia, conforto e eficiência, sempre com cuidado e
              dedicação para oferecer o nosso melhor.
            </div>
            <div className="text-xs sm:text-xl">
              <Link
                href="/contactus"
                className=" py-1 px-3 rounded bg-slate-300 dark:bg-slate-700 
                gap-2 justify-between"
              >
                Entre em contato
              </Link>
            </div>
          </div>
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <div className="flex flex-col ml-[1rem] sm:ml-[10rem] gap-5">
            <div className="text-2xl sm:text-4xl font-poppins font-semibold">
              Nossas habilidades
            </div>
            <div className="hidden sm:block font-poppins indent-10 text-xl indent-10 text-justify">
              Nossas habilidades refletem o cuidado em cada projeto. Combinamos
              tecnologia, design e eficiência para criar ambientes inteligentes,
              funcionais e acolhedores, sempre com foco na experiência de quem
              vive o espaço.
            </div>
            <div className="block sm:hidden font-poppins text-[0.7rem] indent-5 text-justify">
              Unimos tecnologia, design e eficiência para entregar ambientes
              inteligentes e acolhedores, feitos com cuidado em cada detalhe.
            </div>
            <ProgressBar title="Automação Residencial" value={90} />
            <ProgressBar title="Infraestrutura Inteligente" value={85} />
            <ProgressBar title="Sustentabilidade e Eficiência" value={80} />
            <ProgressBar title="Experiência do Usuário" value={88} />
          </div>
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <ElementGrid.Root>
            <ElementGrid.Span1>
              <div>teste</div>
            </ElementGrid.Span1>
            <ElementGrid.Span1>
              <div>teste</div>
            </ElementGrid.Span1>
            <ElementGrid.Span1>
              <div>teste</div>
            </ElementGrid.Span1>
            <ElementGrid.Span1>
              <div>teste</div>
            </ElementGrid.Span1>
          </ElementGrid.Root>
        </ElementGrid.Span1>
      </ElementGrid.Root>
    </div>
  )
}
