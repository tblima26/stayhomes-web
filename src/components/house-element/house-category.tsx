import { Star } from "lucide-react";

interface HouseCategoryProps {
  reviews: number
  score: number
}

export default function HouseCategory({reviews, score}:HouseCategoryProps) {
  return (
    <div className="flex gap-1 items-center">
      <Star className="fill-current text-yellow-400" />
      <Star className="fill-current text-yellow-400" />
      <Star className="fill-current text-yellow-400" />
      <Star className="fill-current text-yellow-400" />
      <Star className="fill-current text-yellow-400" />
      <span className="font-lato ml-2.5"> {score} ({reviews} Reviews)</span>
    </div>
  )
}
