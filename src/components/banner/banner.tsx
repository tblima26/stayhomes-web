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
    <div className="w-full h-full relative">
      <video
        key={video}
        src={video}
        autoPlay
        loop
        muted
        playsInline
        className="top-0 h-screen w-full object-cover z-0 block"
      />

      <div className="absolute inset-0 flex items-center justify-center z-0 ">
        <img
          src="/logo/stayhomes.png"
          alt="logo"
          className="w-[10rem] xl:w-[20rem] 3xl:w-[24rem] h-auto bg-white/10 backdrop-blur-md p-5 border rounded-2xl"
        />
      </div>
    </div>
  )
}
