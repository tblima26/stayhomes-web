import { Progress } from "../ui/progress"

interface ProgressBarProps {
  title: string,
  value: number,
}

export default function ProgressBar({ title, value }: ProgressBarProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between">
        <span className="text-[0.6rem] sm:text-sm">{title}</span>
        <span className="text-[0.6rem] sm:text-sm">{value}</span>
      </div>
      <Progress value={value} />
    </div>
  )
}
