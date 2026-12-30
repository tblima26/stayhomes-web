
import fs from "fs"
import path from "path"

type HouseMediaItem = {
  type: "photo" | "video"
  src: string
}

export function getHouseMedia(houseId: string): HouseMediaItem[] {
  const dir = path.join(process.cwd(), "public/houses", houseId)
  if (!fs.existsSync(dir)) {
    return []
  }

  const files = fs.readdirSync(dir)
  const ordered = files.sort((first, second) => {
    if (first.endsWith(".mp4")) return -1
    if (second.endsWith(".mp4")) return 1
    return 0
  })

  return ordered.map((file) => ({
    type: file.endsWith(".mp4") ? "video" as const : "photo" as const,
    src: `/houses/${houseId}/${file}`,
  }))
}
