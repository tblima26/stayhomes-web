export default function MapsElement() {
  return (
    <div className="h-[15rem] w-[23rem] sm:w-[45rem] xl:sm:w-[85rem] rounded-2xl overflow-hidden">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.6865904546626!2d-48.061768099999995!3d-15.820471300000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935a33205d2aab33%3A0x88ed66899d06743d!2sBanco%20BRB%20-%20Ag%C3%AAncia%20CNB%2012%20(058)!5e0!3m2!1spt-BR!2sbr!4v1764858200023!5m2!1spt-BR!2sbr"
        
        loading="lazy"
        className="h-full w-full"
      />
    </div>
  )
}
