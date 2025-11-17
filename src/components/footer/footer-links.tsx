import Link from "next/link"

export default function FooterLinks() {
  return (
    <div className="hidden sm:block gap-2.5 font-semibold text-xs text-neutral-600 dark:text-neutral-400">
      <div className="flex flex-col gap-y-2">
        <Link href="/about">Sobre</Link>
        <Link href="/">Missão</Link>
        <Link href="/">Serviços</Link>
 
        <Link href="/">Inovação & conforto</Link>
        <Link href="/">Hospedagens</Link>
        <Link href="/">Contato</Link>
      </div>
    </div>
  )
}
