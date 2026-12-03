"use client"

import Image from "next/image"
import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

export type GalleryPhoto = {
  src: string
  alt: string
  className: string
}

export function RoomsPhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const close = useCallback(() => setActiveIndex(null), [])

  const step = useCallback(
    (direction: 1 | -1) => {
      setActiveIndex((current) =>
        current === null
          ? current
          : (current + direction + photos.length) % photos.length,
      )
    },
    [photos.length],
  )

  useEffect(() => {
    if (activeIndex === null) return

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
      if (event.key === "ArrowRight") step(1)
      if (event.key === "ArrowLeft") step(-1)
    }

    window.addEventListener("keydown", handleKey)
    document.body.style.overflow = "hidden"

    return () => {
      window.removeEventListener("keydown", handleKey)
      document.body.style.overflow = "unset"
    }
  }, [activeIndex, close, step])

  const activePhoto = activeIndex === null ? null : photos[activeIndex]

  return (
    <>
      <div className="grid grid-flow-dense auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-4">
        {photos.map((photo, index) => (
          <button
            type="button"
            key={photo.src}
            onClick={() => setActiveIndex(index)}
            aria-label={`Отвори снимка: ${photo.alt}`}
            className={`reveal reveal-zoom group relative cursor-zoom-in overflow-hidden rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A3E36] focus-visible:ring-offset-2 ${photo.className}`}
            style={{ transitionDelay: `${(index % 4) * 0.08}s` }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/15" />
          </button>
        ))}
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-6 top-6 z-10 text-white transition-colors hover:text-white/70"
            aria-label="Затвори снимката"
          >
            <X className="h-9 w-9" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              step(-1)
            }}
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 text-white transition-colors hover:bg-white/10 sm:left-6"
            aria-label="Предишна снимка"
          >
            <ChevronLeft className="h-9 w-9" />
          </button>

          <div className="relative h-full max-h-[88vh] w-full max-w-6xl">
            <Image
              src={activePhoto.src}
              alt={activePhoto.alt}
              fill
              sizes="100vw"
              className="object-contain"
              onClick={(event) => event.stopPropagation()}
            />
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              step(1)
            }}
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 text-white transition-colors hover:bg-white/10 sm:right-6"
            aria-label="Следваща снимка"
          >
            <ChevronRight className="h-9 w-9" />
          </button>

          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-white/60">
            {(activeIndex ?? 0) + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  )
}
