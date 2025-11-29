import Header from "@/components/banner/header"
import CardMember from "@/components/card-member"
import { ElementGrid } from "@/components/element-grid"

export default function Mission() {
  return (
    <div className="w-full mb-[2rem] mb-[10rem]">
      <Header title="Missão" />
      <ElementGrid.Root>
        <ElementGrid.Span1>
          <div className="flex flex-col ml-[1rem] xl:ml-[10rem] gap-y-6 xl:gap-20 p-1 xl:p-6 font-poppins">
            <div className="font-semibold text-xl xl:text-4xl  text-slate-700">
              Nossa Missão
            </div>
            <div className="hidden sm:block text-3xl md:text-xl indent-10 text-justify">
              Nossa missão é transformar a hospedagem corporativa, oferecendo
              espaços que unem conforto, praticidade e tecnologia. Queremos que
              cada viagem de trabalho seja uma experiência produtiva e
              inspiradora, onde seus colaboradores se sintam acolhidos e
              totalmente preparados para entregar o melhor resultado.
              Acreditamos que o bem-estar durante a estadia reflete diretamente
              na performance e na satisfação de cada profissional.
            </div>
            <div className="block sm:hidden text-xs text-justify indent-5">
              Nossa missão é tornar viagens de trabalho mais confortáveis e
              produtivas, oferecendo espaços preparados com tecnologia,
              praticidade e bem-estar para cada colaborador.
            </div>
          </div>
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <div
            className="bg-[url('/images/mission.jpg')] rounded-l-3xl xl:rounded-3xl bg-cover bg-center 
          w-full xl:w-[45rem] h-[14rem] xl:h-[35rem]"
          />
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <div className="h-[14rem] xl:h-[30rem] w-full">
            <video
              src="/videos/cleaner.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="object-cover object-contain rounded-r-3xl h-full object-center"
            />
          </div>
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <div className="flex flex-col mr-[1rem] xl:mr-[10rem] gap-y-6 xl:gap-20 p-1 xl:p-6">
            <div
              className="hidden sm:block indent-10 font-montserrat italic md:text-2xl text-justify 
            text-3xl "
            >
              “A produtividade do profissional depende menos do esforço e mais
              das condições que lhe permitem focar. Quando uma empresa envia
              alguém a trabalho, o ambiente em que ele se hospeda se torna parte
              do desempenho. Criar as circunstâncias certas não é um luxo, mas
              uma responsabilidade gerencial.”
            </div>
            <div className="block sm:hidden text-base text-justify indent-5">
              “A produtividade de um trabalho não é responsabilidade do
              trabalhador, mas do gerente.”
            </div>
            <div className="flex justify-between font-poppins font font-semibold text-[0.7rem] xl:text-xl">
              <div className="hidden xl:block">
                Peter Drucker, The Practice of Management
              </div>
              <div className="block sm:hidden">Peter Drucker</div>
              <div className="">(1954)</div>
            </div>
          </div>
        </ElementGrid.Span1>
      </ElementGrid.Root>

      <div className="flex flex-col items-center justify-center ml-4 gap-10 mt-10 xl:mt-20">
        <div className="text-4xl xl:text-6xl text-slate-500 font-lato  font-bold">
          Nossa Equipe
        </div>
        <div className="text-[0.7rem] xl:text-2xl font-poppins text-justify indent-5 mx-10 xl:mx-20">
          Uma equipe dedicada, experiente e sempre pronta para apoiar cada etapa
          do trabalho.
        </div>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-7">
          <ElementGrid.Span1>
            <CardMember
              path="/images/ceo.jpg"
              name="Alessandra Rios"
              jobTitle="Líder"
            />
          </ElementGrid.Span1>

          <ElementGrid.Span1>
            <CardMember
              path="/images/ceo.jpg"
              name="Barbara Santos"
              jobTitle="Ceo Master"
            />
          </ElementGrid.Span1>
          <ElementGrid.Span1>
            <CardMember
              path="/images/ceo.jpg"
              name="Jaqueline Brandom"
              jobTitle="Colaboradora"
            />
          </ElementGrid.Span1>
          <ElementGrid.Span1>
            <CardMember
              path="/images/ceo.jpg"
              name="Jaqueline Brandom"
              jobTitle="Colaboradora"
            />
          </ElementGrid.Span1>
        </div>
      </div>
    </div>
  )
}
