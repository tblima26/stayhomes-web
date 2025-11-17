"use client"

import { useEffect, useState } from "react"

export default function Banner() {
  const [video, setVideo] = useState("/videos/homepage.mp4")

  useEffect(() => {
    const updateVideo = () => {
      const isDark = document.documentElement.classList.contains("dark")
      setVideo(isDark ? "/videos/homepagedark.mp4" : "/videos/homepage.mp4")
    }

    updateVideo() // executa na montagem

    // Observa mudanças de classe no <html>
    const observer = new MutationObserver(updateVideo)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    return () => observer.disconnect()
  }, [])

  return (
    <video
      key={video}
      src={video}
      autoPlay
      loop
      muted
      playsInline
      className="top-0 h-screen w-full object-cover z-0"
    />
  )
}
