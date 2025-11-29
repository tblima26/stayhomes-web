import { data } from "@/components/data/data"

interface CasaProps {
  params: {
    id: string
  }
}

export default async function CasaPage({ params }: CasaProps) {
  const { id } = await params
  const house = data.houses.find((h) => h.id === Number(id))

  return (
    <div className="flex flex-col justify-center items-center">
<<<<<<< HEAD
      
=======
>>>>>>> a9d36322d65105f75359f706bdd134dda944c8b3
      <h1>Casa selecionada: {id}</h1>
      <p>Banheiros: {house?.bathrooms}</p>
      <p>Quartos: {house?.bedrooms}</p>
      <p>Cozinha: {house?.kitchen}</p>
      <p>Sala de estar: {house?.livingroom}</p>
      <p>Suites: {house?.suites}</p>
    </div>
  )
}
