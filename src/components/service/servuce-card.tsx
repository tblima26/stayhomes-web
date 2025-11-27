import { ElementType } from "react"

interface ServiceCardProps {
  icon: ElementType
  img: string
  title: string
  text: string
}

export default function ServiceCard({
  icon: Icon,
  title,
  text,
  img,
}: ServiceCardProps) {
  return (
    <div
      className="col-span-1 flex flex-col items-center rounded-lg 
  h-[20rem] w-[10rem] sm:h-[26rem] sm:w-[14rem] relative bg-background dark:bg-background"
    >
      {/* Metade de cima (imagem) */}
      <div className="h-1/2 w-full overflow-hidden rounded-t-lg border border-slate-300 dark:border-white">
        <img
          src={`/images/service/${img}`}
          alt="Serviço"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Ícone central entre as duas partes */}
      <div
        className="absolute top-1/2 transform -translate-y-1/2 
    bg-background dark:bg-background rounded-full p-3 shadow 
    border-2 border-slate-300 dark:border-white"
      >
        <Icon className="h-6 w-6" />
      </div>

      {/* Metade de baixo (texto) */}
      <div
        className="h-1/2 w-full flex flex-col items-center justify-center 
    px-3 text-center rounded-b-lg border gap-y-3 border-slate-300 dark:border-white"
      >
        <div className="text-sm sm:text-xl font-semibold mb-1">{title}</div>
        <div className="text-xs ">{text}</div>
      </div>
    </div>
  )
}
