import { data } from "@/components/data/data"
import { ElementGrid } from "@/components/element-grid"
import CardHouse from "@/components/house/card-house"
import Link from "next/link"

export default function Houses() {
  return (
    <div className="flex flex-col items-center justify-center mx-4 xl:mx-6">
      <div className="text-xl 3xl:text-3xl font-lato p-6">Nossas Casas</div>
      <ElementGrid.Root className="xl:grid-cols-4">
        {data.houses.map((house) => (
          <ElementGrid.Span1 key={house.id}>
            <Link href={`/houses/${house.id}`}>
              <CardHouse available={house.available} pathImg={house.media} />
            </Link>
          </ElementGrid.Span1>
        ))}
      </ElementGrid.Root>
    </div>
  )
}
