import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

interface HouseMediaItem {
  type: "photo" | "video",
  src: string
}

interface HouseCarouselProps {
  media: HouseMediaItem[]
  onSelect: (item: HouseMediaItem) => void
}

export default function HouseCarousel({ media }: HouseCarouselProps) {
  return (
    <Carousel className=" mt-7 xl:mt-0">
      <CarouselContent>
        {media.map((item, index) => (
          <CarouselItem key={index} className=" h-[10rem] xl:h-[20rem] basis-1/2 xl:basis-1/4">
            {item.type === "video" ? (
              <video
                src={item.src}
                muted
                autoPlay
                loop
                className="h-full w-full object-cover rounded-2xl"
              />
            ) : (
              <img
                src={item.src}
                alt=""
                className="h-full w-full object-cover rounded-2xl"
              />
            )}
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
