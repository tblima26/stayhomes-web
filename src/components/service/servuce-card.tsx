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
      className=" col-span-1 flex flex-col  items-center rounded 
    mx-[1rem] sm:mx-[10rem] h-[21rem] w-[10rem]"
    >
      <div className="h-[7rem] w-[7rem] sm:h-[12rem] sm:w-[12rem]  border-2 dark:border-white border-slate-900 ">
        <img
          src={`/images/service/${img}`}
          alt="Serviço"
          className="h-full w-full object-cover"
        />
      </div>
      <div
        className=" transform -translate-y-1/2 rounded-full p-3
       border-2 dark:border-white border-slate-900 bg-background dark:bg-background"
      >
        <Icon className="h-5 w-auto" />
      </div>
      <div
        className="flex flex-col items-center justify-between h-full w-full
      border-2 dark:border-white border-slate-900 transform -translate-y-1/2"
      >
        <div>{title}</div>
        <div className="text-[0.7rem]">{text}</div>
      </div>
    </div>
  )
}
