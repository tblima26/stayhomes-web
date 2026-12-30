interface FeatureTextProps {
  title: string
  description: string
}

export function FeatureText({ title, description }: FeatureTextProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 ">
      <div className="text-[0.6rem] sm:text-xl font-semibold">{title}</div>
      <div className="hidden sm:block text-xs 3xl:text-sm text-center text-neutral-500 dark:text-neutral-400">{description}</div>
    </div>
  )
}
