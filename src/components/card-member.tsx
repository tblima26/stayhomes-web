interface CardMemberProps {
  path: string
  name: string
  jobTitle: string
}

export default function CardMember({ path, name, jobTitle }: CardMemberProps) {
  return (
    <div className="flex flex-col items-center justify-center p-4 bg-neutral-100 rounded shadow-2xl">
      <div >
        <img src={path} className=" h-[7rem] w-[7rem] rounded-full sm:rounded-xl object-cover 
        border-2 border-slate-500" />
      </div>
      <div className="font-montserrat text-[0.9rem]">{name}</div>
      <div className="font-poppins text-[0.7rem]">{jobTitle}</div>
    </div>
  )
}
