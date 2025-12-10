import { Button } from "@/components/ui/button"
import Link from "next/link"
import type { ElementType } from "react"

interface InfoSocialProps {
  icon: ElementType,
  link: string
}

export function InfoSocial({ icon: Icon, link }: InfoSocialProps) {
  return (
    <Button asChild>
      <Link href={link}>
        <Icon className="!w-6  !h-6 sm:!w-8  sm:!h-8 xl:!w-10 xl:!h-10 " />
      </Link>
    </Button>
  )
}
