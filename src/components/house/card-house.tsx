import Link from "next/link"

interface CardHouseProps {
  available: boolean
  pathImg: string
  
}

export default function CardHouse({ pathImg, available }: CardHouseProps) {
  return (
    <div
    className="flex flex-col overflow-hidden gap-2 border-2 rounded-xl bg-neutral-300 shadow-2xl dark:bg-slate-900">
      <img
        src={pathImg}
        alt=""
        className={`object-cover 
      ${available ? "" : "grayscale-100 cursor-not-allowed"}`}
      />

      <div className="flex justify-between p-3 ">
        <div className="font-semibold font-poppins text-xs">{available ? "Disponível" : "Indisponivel"}</div>
        <div
          className={`w-3 h-3 rounded-full
      ${available ? "bg-green-500" : "bg-red-500"}`}
        />
      </div>
    </div>
  )
}
