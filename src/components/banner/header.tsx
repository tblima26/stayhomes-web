interface HeaderProps {
  title: string
}

export default function Header({ title }: HeaderProps) {
  return (
    <div className="relative w-full h-[14rem] sm:h-[20rem] flex items-center justify-center">
      <div className="absolute inset-0 bg-[url('/images/stayhome.jpg')] bg-cover bg-center brightness-50"/>

      <div className="relative text-white text-xl sm:text-6xl font-bold font-montserrat">
        {title}
      </div>
    </div>
  )
}
