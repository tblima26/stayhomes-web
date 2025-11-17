import { Instagram } from "lucide-react"
import { Social } from "./rede-social"

export default function SocialMidia() {
  return (
    
    <Social.Root>
      <Social.Links link="https://www.instagram.com/">
        <Social.Icon icon={Instagram} />
      </Social.Links>

      <Social.Links link="https://www.instagram.com/">
        <Social.Icon icon={Instagram} />
      </Social.Links>
      <Social.Links link="https://www.instagram.com/">
        <Social.Icon icon={Instagram} />
      </Social.Links>
    </Social.Root>
  )
}
