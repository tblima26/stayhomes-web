import Header from "@/components/banner/header"

export default function HousesLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="w-full mb-[2rem] sm:mb-[10rem]">
      <Header title="Hospedagens" />
      {children}
    </div>
  )
}
