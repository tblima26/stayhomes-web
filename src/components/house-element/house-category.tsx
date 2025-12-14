import { Star } from "lucide-react";

interface HouseCategoryProps {
  reviews: number
  score: number
}

export default function HouseCategory({reviews, score}:HouseCategoryProps) {
  return (
    <div className="flex gap-0.5 items-center text-[0.7rem] xl:gap-1 xl:text-base my-2">
      <Star className="fill-current text-yellow-400 h-3 w-auto xl:h-6" />
      <Star className="fill-current text-yellow-400 h-3 w-auto xl:h-6" />
      <Star className="fill-current text-yellow-400 h-3 w-auto xl:h-6" />
      <Star className="fill-current text-yellow-400 h-3 w-auto xl:h-6" />
      <Star className="fill-current text-yellow-400 h-3 w-auto xl:h-6" />
      <div className="ml-2 font-lato text-[0.6rem] xl:text-base"> {score} ({reviews} Reviews)</div>
    </div>
  )
}
