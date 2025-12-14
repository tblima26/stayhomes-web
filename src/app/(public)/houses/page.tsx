import { data } from "@/components/data/data"
import { ElementGrid } from "@/components/element-grid"
import CardHouse from "@/components/house/card-house"
import Link from "next/link"

export default function Houses() {
  return (
    <div className="flex flex-col items-center justify-center xl:mx-6">
      <div className="text-xl font-lato p-6">Nossas Casas</div>
      <ElementGrid.Root>
        {data.houses.map((house) => (
          <ElementGrid.Span1 key={house.id}>
            <Link href={`/houses/${house.id}`}>
              <img
                src="/images/nohouse.jpg"
                alt="imagem"
                className={
                  house.available ? "rounded-2xl mb-3" : "rounded-2xl mb-3 grayscale-100"
                }
              />
              <CardHouse available={house.available} pathImg={house.media} />
            </Link>
          </ElementGrid.Span1>
        ))}
      </ElementGrid.Root>
    </div>
  )
}
