import { data } from "@/components/data/data"
import { getHouseMedia } from "@/components/data/utils-data"
import { ElementGrid } from "@/components/element-grid"
import HouseBadge from "@/components/house-element/house-badge"
import HouseCarousel from "@/components/house-element/house-carousel"
import HouseCategory from "@/components/house-element/house-category"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Bed,
  Coffee,
  Droplet,
  Home,
  PhoneCall,
  Sofa,
  Toilet,
} from "lucide-react"
import Link from "next/link"

interface CasaProps {
  params: Promise<{
    id: string
  }>
}
export async function generateStaticParams() {
  return data.houses.map((house) => ({
    id: String(house.id),
  }))
}

export const dynamicParams = false

export default async function CasaPage({ params }: CasaProps) {
  const { id } = await params
  const house = data.houses.find((h) => h.id === Number(id))
  if (house?.available) {
    const photos = getHouseMedia(id).filter((item) => item.type === "photo")

    return (
      <ElementGrid.Root>
        <ElementGrid.Span1>
          <div className="xl:ml-[10rem]">
            <video
              src={`/houses/${id}/house.mp4`}
              autoPlay
              loop
              muted
              playsInline
              className="h-[11.5rem] xl:h-full w-full object-cover rounded-r-2xl xl:rounded-2xl overflow-hidden"
            />
            <div className="xl:hidden block h-[10rem] ml- xl:ml-[10rem]">
              <HouseCarousel media={photos} />
            </div>
          </div>
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <div className=" flex flex-col h-full justify-between mr-[1rem] xl:mr-[10rem] ">
            <div className="flex gap-10 items-center">
              <h1 className="text-[0.7rem] text-neutral-500 font-semibold font-lato">
                Casa {id}
              </h1>
              <HouseBadge available={house.available} />
            </div>
            <span className="my-4 xl:my-0 text-xs xl:text-2xl font-semibold font-lato">
              Residencial Alpha Ville
            </span>
            <HouseCategory score={4.8} reviews={15} />
            <div className="text-[0.6rem] xl:text-base text-neutral-600 dark:text-neutral-300 font-poppins">
              “StayHomes: onde cada casa combina conforto, estilo e bem-estar,
              oferecendo experiências únicas em todos os detalhes.”
            </div>
            <Separator orientation="horizontal" className="mt-2 md:mt-0" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 xl:gap-4 font-poppins">
              <div className="col-span-1 md:col-span-2 font-semibold font-lato text-xs xl:text-xl py-2 xl:py-0">
                Especificação
              </div>
              <div className="col-span-1 space-y-2">
                <p className="flex gap-3 items-center text-[0.7rem] xl:text-base">
                  <Toilet className="w-auto h-3 xl:h-5" />
                  Banheiros: {house.bathrooms}
                </p>
                <p className="flex gap-3 items-center text-[0.7rem] xl:text-base">
                  <Bed className="w-auto h-3 xl:h-5" />
                  Quartos: {house.bedrooms}
                </p>
                <p className="flex gap-3 items-center text-[0.7rem] xl:text-base">
                  <Coffee className="w-auto h-3 xl:h-5" />
                  Cozinha: {house.kitchen}
                </p>
              </div>
              <div className="col-span-1 space-y-2">
                <p className="flex gap-3 items-center text-[0.7rem] xl:text-base">
                  <Sofa className="w-auto h-3 xl:h-5" />
                  Sala de estar: {house.livingroom}
                </p>
                <p className="flex gap-3 items-center text-[0.7rem] xl:text-base">
                  <Home className="w-auto h-3 xl:h-5" />
                  Suites: {house.suites}
                </p>
                <p className="flex gap-3 items-center text-[0.7rem] xl:text-base">
                  <Droplet className="w-auto h-3 xl:h-5" />
                  Piscina: {house.pool ? "Sim" : "Não"}
                </p>
              </div>
            </div>
            <div>
              <Button asChild>
                <div className="gap-x-4">
                  <PhoneCall className="animate-bounce" />
                  <Link href="/contactus">Entre em contato agora!</Link>
                </div>
              </Button>
            </div>
          </div>
        </ElementGrid.Span1>
        <ElementGrid.Span2>
          <div className="hidden xl:block h-auto xl:mx-[10rem]">
            <HouseCarousel media={photos} />
          </div>
        </ElementGrid.Span2>
      </ElementGrid.Root>
    )
  } else {
    return (
      <div className="mt-10 h-[35rem] w-full ">
        <div
          className="bg-[url('/images/construction.jpg')] w-full h-full bg-cover 
        flex flex-col gap-5 items-center justify-center"
        >
          <img
            src="/logo/stayhomes.png"
            alt="logo"
            className="h-[10rem] bg-cover"
          />
          <span className="text-xl xl:text-3xl font-bold font-montserrat py-2 px-6 text-emerald-700 bg-accent/80 rounded-3xl">
            Estamos em obras para em breve atendê-los!
          </span>
        </div>
      </div>
    )
  }
}
