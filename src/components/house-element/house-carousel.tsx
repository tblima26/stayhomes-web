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
    <Carousel>
      <CarouselContent>
        {media.map((item, index) => (
          <CarouselItem key={index} className="basis-1/3">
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
