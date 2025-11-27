import Header from "@/components/banner/header"

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="w-full mb-[2rem] sm:mb-[10rem]">
        <Header title="Serviços" />
        {children}
      </div>
    </div>
  )
}
