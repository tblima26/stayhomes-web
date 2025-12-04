import Header from "@/components/banner/header"
import MapsElement from "@/components/contact/google-maps-element"

export default function ContactUs() {
  return (
    <div className="w-full mb-[2rem] sm:mb-[10rem]">
      <Header title="Contatos" />
      <div className="flex flex-col items-center justify-center">
        
        <MapsElement />
      </div>
    </div>
  )
}
