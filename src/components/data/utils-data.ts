
import fs from "fs"
import path from "path"

export function getHouseMedia(houseId: string) {
  const dir = path.join(process.cwd(), "public/houses", houseId)
  const files = fs.readdirSync(dir)
  const ordered = files.sort(file => file.endsWith(".mp4") ? -1 : 1)

  if (!fs.existsSync(dir)) {
    return null
  }

  return ordered.map(file => ({
    type: file.endsWith(".mp4") ? "video" : "image",
    src: `/houses/${houseId}/${file}`
  }))
}
