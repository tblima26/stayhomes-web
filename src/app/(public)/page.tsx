import Banner from "@/components/banner/banner"
import FeatureBanner from "@/components/feature-banner"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import WhyUsHomePage from "@/components/why-us"

export default function App() {
  return (
    <div className="flex flex-col justify-center items-center">
      <Banner />
      <FeatureBanner />
      <WhyUsHomePage />
      <div className="w-full flex flex-col mt-10 p-5 justify-center items-center
      bg-neutral-200 dark:bg-slate-900">
        <span className="text-3xl font-poppins text-slate-700 dark:text-white">Explore nossas Casas</span>
        <div className=" mt-10">
          <Carousel>
            <CarouselContent className="h-[20rem] w-full sm:w-[60rem] 3xl:w-[90rem] 3xl:h-[24rem]">
              <CarouselItem className="basis-full sm:basis-1/3 3xl:basis-1/4">
                <div className="h-full overflow-hidden rounded-2xl">
                  <img
                    src="/images/nohouse.jpg"
                    alt="nohouse"
                    className="h-full w-full object-cover grayscale-100"
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-full sm:basis-1/3 3xl:basis-1/4">
                <div className="h-full overflow-hidden rounded-2xl">
                  <img
                    src="/images/nohouse.jpg"
                    alt="nohouse"
                    className="h-full w-full object-cover grayscale-100"
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-full sm:basis-1/3 3xl:basis-1/4">
                <div className="h-full overflow-hidden rounded-2xl">
                  <img
                    src="/images/nohouse.jpg"
                    alt="nohouse"
                    className="h-full w-full object-cover grayscale-100"
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-full sm:basis-1/3 3xl:basis-1/4">
                <div className="h-full overflow-hidden rounded-2xl">
                  <img
                    src="/images/nohouse.jpg"
                    alt="nohouse"
                    className="h-full w-full object-cover grayscale-100"
                  />
                </div>
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious className="dark:bg-background"/>
            <CarouselNext className="dark:bg-background" />
          </Carousel>
        </div>
      </div>
    </div>
  )
}
