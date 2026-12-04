"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react"

import { BookingModal } from "@/components/booking-modal"
import { SiteHeader } from "@/components/site-header"
import { trackEvent } from "@/lib/gtag"

type PriceCard = {
  title: string
  priceBgn: string
  priceEur: string
  note: string
  featured?: boolean
}

type Room = {
  title: string
  image: string
  alt: string
}

const rooms: Room[] = [
  {
    title: "Цветна пролет",
    image: "/au-nature/stai/cvetna-prolet.jpg",
    alt: "Апартамент Цветна пролет в къща за гости Au Nature",
  },
  {
    title: "Летни емоции",
    image: "/au-nature/stai/letni-emocii.jpg",
    alt: "Апартамент Летни емоции в къща за гости Au Nature",
  },
  {
    title: "Ароматна есен",
    image: "/au-nature/stai/aromatna-esen.jpg",
    alt: "Стая Ароматна есен в къща за гости Au Nature",
  },
  {
    title: "Морски тайни",
    image: "/au-nature/stai/morski-taini.jpg",
    alt: "Стая Морски тайни в къща за гости Au Nature",
  },
  {
    title: "Зимно предизвикателство",
    image: "/au-nature/stai/zimno-predizvikatelstvo.jpg",
    alt: "Стая Зимно предизвикателство в къща за гости Au Nature",
  },
  {
    title: "Планински романс",
    image: "/planinskiromans_1.jpg",
    alt: "Стая Планински романс в къща за гости Au Nature",
  },
  {
    title: "Речни брегове",
    image: "/au-nature/stai/rechni-bregove.jpg",
    alt: "Стая Речни брегове в къща за гости Au Nature",
  },
  {
    title: "Пустинна нощ",
    image: "/au-nature/stai/pustinna-nosht.jpg",
    alt: "Стая Пустинна нощ в къща за гости Au Nature",
  },
]

function RoomLightbox({
  index,
  onClose,
  onNavigate,
}: {
  index: number
  onClose: () => void
  onNavigate: (nextIndex: number) => void
}) {
  const room = rooms[index]
  const showPrevious = () => onNavigate((index - 1 + rooms.length) % rooms.length)
  const showNext = () => onNavigate((index + 1) % rooms.length)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
      if (event.key === "ArrowLeft") onNavigate((index - 1 + rooms.length) % rooms.length)
      if (event.key === "ArrowRight") onNavigate((index + 1) % rooms.length)
    }

    window.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "unset"
    }
  }, [index, onClose, onNavigate])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Снимка: ${room.title}`}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-4 bg-black/95 p-4"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-6 top-6 z-10 text-white transition-colors hover:text-white/70"
        aria-label="Затвори снимката"
      >
        <X className="h-9 w-9" />
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          showPrevious()
        }}
        className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:left-6"
        aria-label="Предишна стая"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <div className="relative h-[80vh] w-full max-w-6xl">
        <Image
          src={room.image}
          alt={room.alt}
          fill
          unoptimized
          sizes="100vw"
          className="object-contain"
          onClick={(event) => event.stopPropagation()}
        />
      </div>

      <p className="font-serif text-xl font-light tracking-wide text-white">
        {room.title}
        <span className="ml-3 text-sm text-white/60">
          {index + 1} / {rooms.length}
        </span>
      </p>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          showNext()
        }}
        className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-6"
        aria-label="Следваща стая"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  )
}

function RoomCard({
  room,
  onBookingClick,
  onImageClick,
  index = 0,
}: {
  room: Room
  onBookingClick: () => void
  onImageClick: () => void
  index?: number
}) {
  return (
    <article
      className="reveal group overflow-hidden rounded-[2rem] bg-white shadow-sm"
      style={{ transitionDelay: `${(index % 3) * 0.12}s` }}
    >
      <button
        type="button"
        onClick={onImageClick}
        className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden"
        aria-label={`Уголеми снимката на ${room.title}`}
      >
        <Image
          src={room.image}
          alt={room.alt}
          fill
          unoptimized
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute bottom-4 right-4 rounded-full bg-[#3A2A25]/70 p-2 text-white">
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>

      <div className="flex flex-col gap-5 p-8">
        <h3 className="font-serif text-2xl font-light text-[#3A2A25]">
          {room.title}
        </h3>

        <div className="flex flex-wrap items-center gap-6">
          <Link
            href="/gallery"
            className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8A3E36] transition hover:text-[#6C141C]"
          >
            Разгледайте →
          </Link>

          <button
            type="button"
            onClick={() => {
              trackEvent("booking_click", {
                room_name: room.title,
                button_location: "rooms_page",
                page_path: window.location.pathname,
              })
              onBookingClick()
            }}
            className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8A3E36] transition hover:text-[#6C141C]"
          >
            Резервирайте →
          </button>
        </div>
      </div>
    </article>
  )
}

const housePrices: PriceCard[] = [
  {
    title: "При повече нощувки",
    priceBgn: "879.90",
    priceEur: "450.00",
    note: "на вечер",
  },
  {
    title: "При една нощувка",
    priceBgn: "1400.00",
  priceEur: "700.00",
  note: "на вечер",
  featured: true,
  },
  {
  title: "Цена за зимен период",
  priceBgn: "977.92",
  priceEur: "500.00",
  note: "на вечер",
  },
  ]

const singlePrices: PriceCard[] = [
  {
    title: "Стая",
    priceBgn: "97.80",
    priceEur: "50.00",
    note: "на нощувка",
  },
  {
    title: "Апартамент",
    priceBgn: "136.90",
    priceEur: "70.00",
    note: "на нощувка",
    featured: true,
  },
]

function PriceCard({ item, index = 0 }: { item: PriceCard; index?: number }) {
  const backgroundClass = item.featured ? "bg-[#8A3E36]" : "bg-[#3A2A25]"

  return (
    <article
      className="reveal overflow-hidden rounded-[2rem] shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
      style={{ transitionDelay: `${(index % 2) * 0.12}s` }}
    >
      <div className={`${backgroundClass} p-10 text-center text-white`}>
        <h3 className="mb-2 font-serif text-2xl font-light tracking-wide">
          {item.title}
        </h3>

        <div className="my-6 leading-tight">
          <span className="font-serif text-4xl font-light">
            {item.priceEur}
          </span>
          <span className="ml-2 text-lg">евро</span>
        </div>

        <p className="text-sm uppercase tracking-[0.25em] text-white/70">
          {item.note}
        </p>
      </div>
    </article>
  )
}

export default function RoomsClientPage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  const openBookingModal = () => {
    setIsBookingModalOpen(true)
  }

  const closeBookingModal = () => {
    setIsBookingModalOpen(false)
  }

  return (
    <main className="bg-[#FFF7ED] text-[#2F2521]">
      <SiteHeader />

      <section className="relative min-h-screen overflow-hidden">
        <Image
          src="/au-nature/dvor-hamak.jpeg"
          alt="Къща за гости Au Nature със зелен двор и хамак"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex min-h-screen items-center justify-center px-6 text-center text-white">
          <div className="max-w-4xl">
            <p className="hero-rise hero-rise-1 mb-6 text-sm uppercase tracking-[0.45em] text-white/80">
              Настаняване
            </p>

            <h1 className="hero-rise hero-rise-2 mb-8 font-serif text-5xl font-light tracking-[0.22em] sm:text-7xl">
              СТАИ И АПАРТАМЕНТИ
            </h1>

            <p className="hero-rise hero-rise-3 mx-auto max-w-2xl text-lg leading-8 text-white/90">
              Стил и комфорт в оригинален интериор, допълващ природната тематика.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="reveal mb-14 text-center">
            <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#8A3E36]">
              Au Nature
            </p>

            <h2 className="mb-6 text-balance font-serif text-4xl font-light text-[#3A2A25] sm:text-5xl">
              Апартаменти и стаи
            </h2>

            <p className="mx-auto max-w-3xl text-pretty text-lg leading-8 text-neutral-700 md:text-xl md:leading-9">
              Всяка стая и апартамент в Au Nature има собствен характер – интериор,
              вдъхновен от сезоните, морето, реките, планините и цветята, с ръчно
              изработени декорации от природни материали. Апартаментите разполагат
              с отделна спалня, разтегателен диван, телевизор, хладилник и голяма
              тераса, а стаите предлагат уютна атмосфера за спокойна почивка сред
              природата. Натиснете снимка, за да я разгледате в по-голям размер.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room, index) => (
              <RoomCard
                key={room.title}
                room={room}
                index={index}
                onBookingClick={openBookingModal}
                onImageClick={() => setLightboxIndex(index)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 sm:py-28">
        <div className="reveal mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
          <h2 className="text-balance font-serif text-3xl font-light text-[#3A2A25] sm:text-4xl">
            Уют и спокойствие сред природата
          </h2>

          <div className="flex flex-col gap-6 text-lg leading-9 text-neutral-700">
            <p className="text-pretty">
              Къщата разполага с два апартамента и шест стаи, стилно и комфортно
              обзаведени. Всяка от тях е с различен интериор, вдъхновен от
              сезоните, морето, реките, планините и цветята, за да Ви потопи в
              свежа и спокойна атмосфера.
            </p>

            <p className="text-pretty">
              Отвъд стаите Ви очакват просторна обща зала с трапезария, камина
              и билярд, джакузи под дървена беседка, слънчева веранда и голям
              зелен двор – място за спокойни сутрини и топли вечери с приятели и
              семейство.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              trackEvent("booking_click", {
                button_location: "rooms_page",
                page_path: window.location.pathname,
              })
              openBookingModal()
            }}
            className="inline-flex rounded-full bg-[#8A3E36] px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-[#6C141C]"
          >
            Резервирайте
          </button>
        </div>
      </section>

      <section className="px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mb-14 text-center">
            <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#8A3E36]">
              Цени
            </p>

            <h2 className="mb-4 font-serif text-4xl font-light text-[#3A2A25] sm:text-5xl">
              Наемане на цялата къща
            </h2>

            <p className="text-base leading-8 text-neutral-600">
              Подходящо за групи, семейни събирания и специални събития.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 lg:grid-cols-3">
            {housePrices.map((item, index) => (
              <PriceCard key={item.title} item={item} index={index} />
            ))}
          </div>

          <p className="mx-auto my-10 max-w-2xl text-center text-base leading-8 text-neutral-600">
            Ако Вашата компания е различна като брой гости, може да разгледате
            цените по-долу за отделно настаняване.
          </p>

          <div className="reveal mb-14 mt-20 text-center">
            <h2 className="mb-4 font-serif text-4xl font-light text-[#3A2A25] sm:text-5xl">
              Цени при отделно настаняване
            </h2>

            <p className="text-base leading-8 text-neutral-600">
              В цената са включени нощувка, туристически данък, ДДС, интернет и
              паркинг.
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            {singlePrices.map((item, index) => (
              <PriceCard key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-3xl space-y-4 text-center text-base leading-8 text-neutral-600">
            <p>
              Резервацията се потвърждава след изпратено капаро до пет дни от
              деня на резервацията по банковата сметка на фирмата. Възрастен,
              настанен в самостоятелна стая, заплаща 70% от стойността на цялата
              стая.
            </p>

            <p>
              Домашни любимци се допускат след запитване, срещу еднократна такса
              от 30 евро за малка порода и 40 евро за средна порода, независимо
              от периода на престой.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#8A3E36] px-6 py-24 text-white">
        <div className="reveal mx-auto max-w-4xl text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-white/60">
            Контакти
          </p>

          <h2 className="mb-8 font-serif text-4xl font-light sm:text-5xl">
            Посетете ни!
          </h2>

          <p className="mx-auto mb-9 max-w-2xl text-lg leading-9 text-white/85">
            Намираме се в село Голяма Желязна, в сърцето на Троянския Балкан.
            Селото е разположено на 30 км западно от град Троян и на 110 км от
            град София. Локацията е леснодостъпна, тъй като се намира на 10 км от
            главния път София – Варна.
          </p>

          <a
            href="tel:+359877133188"
            className="inline-flex rounded-full bg-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#8A3E36] transition hover:bg-white/90"
          >
            +359 877 133 188
          </a>
        </div>
      </section>

      {lightboxIndex !== null && (
        <RoomLightbox
          index={lightboxIndex}
          onClose={closeLightbox}
          onNavigate={setLightboxIndex}
        />
      )}

      <BookingModal isOpen={isBookingModalOpen} onClose={closeBookingModal} />
    </main>
  )
}
