import MetricCounter from "@/components/about/metric-counter"
import ProgressBar from "@/components/about/progress-bar"
import Header from "@/components/banner/header"
import { ElementGrid } from "@/components/element-grid"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function About() {
  return (
    <div className="w-full mb-[2rem] xl:mb-[10rem]">
      <Header title="Sobre" />
      <div className="h-50 w-50 notebook:bg-purple-600 xl:bg-emerald-600"/>
      <ElementGrid.Root>
        <ElementGrid.Span1>
          <div
            className="bg-[url('/images/smarthouse-about.jpg')] rounded-r-3xl 
            xl:rounded-3xl bg-cover bg-top 
          w-full h-[18rem] notebook:w-[35rem] xl:w-[45rem] sm:h-[35rem] notebook:xl:h-[47rem] ml-0 xl:ml-[8rem]"
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <div className="flex flex-col mr-[1rem]  xl:mr-[2rem] xl:mr-[10rem] gap-6 xl:gap-10 justify-center h-full">
            <div className="text-xl sm:text-3xl  xl:text-6xl font-poppins font-semibold ">
              <div className="text-[0.6rem] xl:text-2xl sm:text-base">
                Sobre nós
              </div>
              Sempre faremos o nosso melhor!
            </div>
            <div className=" hidden sm:block indent-10 font-poppins text-xl text-justify ">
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
            <div className="text-xs xl:text-xl">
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
          <div className="flex flex-col ml-[1rem] sm:ml-[3rem] xl:ml-[10rem] gap-5">
            <div className="text-2xl xl:text-4xl font-poppins font-semibold">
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
              <MetricCounter text="Avaliações Positivas" value={96} />
            </ElementGrid.Span1>
            <ElementGrid.Span1>
              <div className="mr-[1rem] xl:mr-[20rem]">
                <MetricCounter
                  text="Obras em Andamento"
                  value={9}
                  hasOpperation
                />
              </div>
            </ElementGrid.Span1>
            <ElementGrid.Span1>
              <MetricCounter text="Cidades" value={14} />
            </ElementGrid.Span1>
            <ElementGrid.Span1>
              <div className="mr-[1rem] xl:mr-[20rem]">
                <MetricCounter text="Parceiros" value={76} />
              </div>
            </ElementGrid.Span1>
            <div
              className="block xl:hidden col-span-2 bg-[url('/images/projects-skills.jpg')] rounded-l-3xl xl:rounded-3xl bg-cover bg-top 
          w-full h-[11rem]"
            />
          </ElementGrid.Root>
        </ElementGrid.Span1>
        <ElementGrid.Span2>
          <div
            className="relative w-[20rem] md:w-[40rem] xl:w-[70rem]  h-[12rem] xl:h-[18rem] 
          flex items-center justify-center col-span-2 mx-auto shadow-2xl"
          >
            <div className="absolute inset-0 bg-[url('/images/contract-us.jpg')] bg-cover bg-center brightness-50 rounded-xl xl:rounded-3xl" />{" "}
            <div className="relative font-thin text-white flex flex-col items-center justify-center px-4 gap-6 font-poppins">
              <div className="text-[0.7rem] xl:text-base">
                Garanta sua estadia!
              </div>
              <div className="text-base xl:text-4xl font-semibold ">
                Casas modernas e prontas para sua melhor temporada.
              </div>
              <div>
                <Button asChild>
                  <Link href="/contactus"> Saiba mais </Link>
                </Button>
              </div>
            </div>
          </div>
        </ElementGrid.Span2>
      </ElementGrid.Root>
    </div>
  )
}
