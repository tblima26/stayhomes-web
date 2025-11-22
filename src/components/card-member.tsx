interface CardMemberProps {
  path: string
  name: string
  jobTitle: string
}

export default function CardMember({ path, name, jobTitle }: CardMemberProps) {
  return (
    <div
      className="flex flex-col items-center justify-center p-4 sm:p-7 bg-neutral-300 dark:bg-slate-700 
    rounded-xl shadow-2xl gap-4 hover:bg-slate-500 dark:hover:bg-emerald-700 transition-all duration-300"
    >
      <div>
        <img
          src={path}
          className=" h-[7rem] w-[7rem] sm:h-[12rem] sm:w-[12rem] rounded-full object-cover  
        border-2 border-slate-500 object-top"
        />
      </div>
      <div className="font-montserrat text-[0.9rem] sm:text-[1.3rem] font-semibold">
        {name}
      </div>
      <div className="font-poppins text-[0.7rem] sm:text-[1rem]">
        {jobTitle}
      </div>
    </div>
  )
}
