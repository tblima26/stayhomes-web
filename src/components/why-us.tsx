export default function WhyUsHomePage() {
  return (
    <div className="w-full justify-center 3xl:max-w-[110rem] 3xl:mx-auto">
      <div className="flex items-center justify-center">
        <span className="sm:text-5xl text-xl mb-[3rem] sm:mb-[6rem] font-poppins text-slate-700 dark:text-white">
          POR QUE NÓS?
        </span>
      </div>
      <div className="grid grid-cols-2 gap-5 sm:gap-10 ">
        <div className="col-span-1 h-[10rem] sm:h-[30rem] bg-[url('/images/smarthome.jpg')] 
        bg-cover bg-center rounded-r-4xl 3xl:rounded-4xl my-auto shadow-2xl" />
        <div className="block sm:hidden text-xs">
          <ul className="text-justify space-y-3">
            <li>Economia de recursos.</li>
            <li>Ambientes modernos.</li>
            <li>Segurança elevada.</li>
            <li>Suporte ágil.</li>
            <li>Conforto diário.</li>
            <li>Tecnologia integrada.</li>
          </ul>
        </div>
        <div className="hidden sm:block text-2xl space-y-5 text-justify mr-[10rem]">
          <p>
            Escolher nossa empresa é optar por uma parceria guiada por inovação,
            tecnologia e confiança.
          </p>
          <p>
            Cada projeto é pensado para unir design, eficiência e impacto
            positivo, transformando ambientes com soluções inteligentes e
            sustentáveis.
          </p>
          <p>
            Aplicamos tecnologia de forma estratégica para promover automação,
            conforto e desempenho real, sempre priorizando a experiência do
            cliente.
          </p>
          <p>
            Nosso compromisso está na qualidade, na transparência e em um
            suporte próximo, criando relações sólidas e resultados consistentes.
          </p>
          <p>
            Mais do que serviços, entregamos valor, modernidade e propósito,
            conectando pessoas, tecnologia e bem estar em cada detalhe.
          </p>
        </div>
        <div className="block sm:hidden text-xs ">
          <ul className="text-justify space-y-3 ml-[2.5rem]">
            <li>Controle pelo celular.</li>
            <li>Rotinas automáticas.</li>
            <li>Segurança rápida.</li>
            <li>Ambiente inteligente.</li>
            <li>Ajustes em um toque.</li>
            <li>Conforto imediato.</li>
          </ul>
        </div>
        <div className="hidden sm:block text-2xl space-y-5 text-justify ml-[10rem]">
          <p>
            Nossa empresa transforma a forma de viver ao permitir que cada
            ambiente seja controlado pelo celular com praticidade e eficiência.
          </p>
          <p>
            Os espaços são planejados para oferecer conforto e tecnologia,
            criando uma experiência simples e funcional no dia a dia.
          </p>
          <p>
            A automação coloca todas as ações nas mãos do usuário, facilitando
            ajustes, rotinas e cuidados que tornam a casa mais inteligente.
          </p>
          <p>
            Trabalhamos com transparência e qualidade para garantir segurança,
            estabilidade e uma vivência moderna em qualquer situação.
          </p>
          <p>
            Mais do que praticidade, entregamos uma nova relação com o lar,
            unindo tecnologia e bem estar em cada detalhe.
          </p>
        </div>
        <div className="col-span-1 h-[10rem] sm:h-[30rem] bg-[url('/images/smartphone.jpg')] 
        bg-cover bg-center rounded-l-4xl 3xl:rounded-4xl my-auto shadow-2xl" />
      </div>
    </div>
  )
}
