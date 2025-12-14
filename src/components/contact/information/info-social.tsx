import { Button } from "@/components/ui/button"
import Link from "next/link"
import type { ElementType } from "react"

interface InfoSocialProps {
  icon: ElementType,
  link: string
}

export function InfoSocial({ icon: Icon, link }: InfoSocialProps) {
  return (
    <Button asChild className="dark:bg-slate-900">
      <Link href={link}>
        <Icon className="!w-4  !h-4 sm:!w-6  sm:!h-6 xl:!w-8 xl:!h-8 bg text-white" />
      </Link>
    </Button>
  )
}
