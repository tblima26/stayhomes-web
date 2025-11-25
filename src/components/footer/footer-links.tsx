import Link from "next/link"

export default function FooterLinks() {
  return (
    <div className="hidden sm:block gap-2.5 font-semibold text-xs text-neutral-600 dark:text-neutral-400">
      <div className="flex flex-col gap-y-2">
        <Link href="/about">Sobre</Link>
        <Link href="/mission">Missão</Link>
        <Link href="/services">Serviços</Link>
        <Link href="/houses">Hospedagens</Link>
        <Link href="/contactus">Contato</Link>
      </div>
    </div>
  )
}
