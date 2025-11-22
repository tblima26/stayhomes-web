"use client"

import CountUp from "react-countup"

interface MetricCounterProps {
  value: number
  text: string
  hasOpperation?: boolean
}

export default function MetricCounter({
  value,
  text,
  hasOpperation,
}: MetricCounterProps) {
  return (
    <div className=" col-span-1 flex flex-col items-center justify-center">
      <div className="text-3xl sm:text-6xl font-semibold font-poppins flex">
        {hasOpperation ? "+" : " "} <CountUp end={value} />
      </div>
      <div>
        <span className="text-[0.7rem] sm:text-xl">{text}</span>
      </div>
    </div>
  )
}
