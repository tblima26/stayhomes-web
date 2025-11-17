import SocialMidia from "./social-midia"
import { Label } from "./ui/label"
import FooterLinks from "./footer/footer-links"
import { Separator } from "./ui/separator"
import { Social } from "./rede-social"

export default function Footer() {
  return (
    <section className="w-full bg-neutral-300 dark:bg-neutral-950 pt-6">
      <div className="flex flex-col sm:flex-row justify-between sm:justify-around items-center p-7 space-y-10">
        <div className="w-2/6 sm:w-20 h-auto flex items-center">
          <img src="/logo/stayhomes.png" alt="logo" className="grayscale-100" />
        </div>
        <FooterLinks />
        <div className="block sm:hidden ">
          <SocialMidia />
        </div>
        <div className="hidden sm:block flex-col text-neutral-500 dark:text-neutral-600">
          <div>Localização</div>
          <div>Cel.</div>
          <div>link endereço</div>
        </div>
      </div>
      <Separator />
      <div className="flex justify-between sm:justify-around p-5">
        <div className="hidden sm:block items-center">
          <Label className="text-xs text-neutral-600 dark:text-neutral-400">
            © 2025 StayHomes. Todos os direitos reservados. Desenvolvido por
            Thiago Borges.
          </Label>
        </div>
        <div className="block sm:hidden items-center">
          <Label className="text-[0.6rem] sm:text-xs ">
            © 2025 StayHomes | Thiago Borges
          </Label>
        </div>
        <div className="hidden sm:block">
          <SocialMidia />
        </div>
      </div>
    </section>
  )
}
/**
 *
 *
 *
 */
