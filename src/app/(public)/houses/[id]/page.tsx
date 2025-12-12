import { data } from "@/components/data/data"
import { getHouseMedia } from "@/components/data/utils-data"
import { ElementGrid } from "@/components/element-grid"
import HouseBadge from "@/components/house-element/house-bedge"
import HouseCarousel from "@/components/house-element/house-carousel"
import HouseCategory from "@/components/house-element/house-category"
import { Separator } from "@/components/ui/separator"
import { Bed, Coffee, Droplet, Home, Sofa, Star, Toilet } from "lucide-react"

interface CasaProps {
  params: {
    id: string
  }
}

export default async function CasaPage({ params }: CasaProps) {
  const { id } = await params
  if (Number(id) < 3) {
    const house = data.houses.find((h) => h.id === Number(id))
    const photos = getHouseMedia(id)

    return (
      <ElementGrid.Root>
        <ElementGrid.Span1>
          <div className="ml-[10rem]">
            <video
              src={`/houses/${id}/house.mp4`}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover rounded-2xl overflow-hidden"
            />
          </div>
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <div className=" flex flex-col h-full justify-between mr-[10rem]">
            <div className="flex gap-10 items-center">
              <h1 className="text-[0.7rem] text-neutral-500 font-semibold font-lato">
                Casa {id}
              </h1>
              <HouseBadge available />
            </div>
            <span className="text-2xl font-semibold font-lato">
              Residencial Alpha Ville
            </span>
            <HouseCategory score={4.8} reviews={15} />
            <div className="text-xs text-neutral-600 dark:text-neutral-300 font-poppins">
              “StayHomes: onde cada casa combina conforto, estilo e bem-estar,
              oferecendo experiências únicas em todos os detalhes.”
            </div>
            <Separator orientation="horizontal" />
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 font-semibold font-lato">
                Especificação
              </div>
              <div className="col-span-1 space-y-1">
                <p className="flex gap-3 items-center">
                  <Toilet size={20} />
                  Banheiros: {house?.bathrooms}
                </p>
                <p className="flex gap-3 items-center">
                  <Bed size={20} />
                  Quartos: {house?.bedrooms}
                </p>
                <p className="flex gap-3 items-center">
                  <Coffee size={20} />
                  Cozinha: {house?.kitchen}
                </p>
              </div>
              <div className="col-span-1 space-y-1">
                <p className="flex gap-3 items-center">
                  <Sofa size={20} />
                  Sala de estar: {house?.livingroom}
                </p>
                <p className="flex gap-3 items-center">
                  <Home size={20} />
                  Suites: {house?.suites}
                </p>
                <p className="flex gap-3 items-center">
                  <Droplet size={20} />
                  Piscina: {house?.pool ? "Sim" : "Não"}
                </p>
              </div>
            </div>
          </div>
        </ElementGrid.Span1>
        <ElementGrid.Span1>
          <div className="ml-[10rem]">
            <HouseCarousel media={photos} />
          </div>
        </ElementGrid.Span1>
      </ElementGrid.Root>
    )
  } else {
    return (
      <div className="mt-10 h-[35rem] w-full ">
        <div
          className="bg-[url('/images/construction.jpg')] w-full h-full bg-cover 
        flex flex-col gap-5 items-center justify-center"
        >
         
            <img src="/logo/stayhomes.png" alt="logo" className="h-[10rem] bg-cover" />
            <span className="text-3xl font-bold font-montserrat py-2 px-6 text-emerald-700 bg-accent/80 rounded-3xl">
              Estamos em construção de novas casas...
            </span>
     
        </div>
      </div>
    )
  }
}
