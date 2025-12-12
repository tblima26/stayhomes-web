interface HouseBadgeProps {
  available: boolean
}

export default function HouseBadge({ available }: HouseBadgeProps) {
  return (
    <div
      className={
        available
          ? `text-[0.6rem] font-lato  py-1 px-3 rounded-2xl border-2 text-emerald-500 bg-emerald-100 border-emerald-300`
          : `text-[0.6rem] font-lato  py-1 px-3 rounded-2xl border-2 text-red-500 bg-red-100 border-red-300`
      }
    >
      {available ? "Disponivel" : "Construindo..."}
    </div>
  )
}
