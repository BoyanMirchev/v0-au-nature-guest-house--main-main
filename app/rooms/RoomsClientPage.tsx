"use client"

import Image from "next/image"
import { useState } from "react"

import { BookingModal } from "@/components/booking-modal"
import {
  RoomsPhotoGallery,
  type GalleryPhoto,
} from "@/components/rooms-photo-gallery"
import { SiteHeader } from "@/components/site-header"
import { trackEvent } from "@/lib/gtag"

type PriceCard = {
  title: string
  priceBgn: string
  priceEur: string
  note: string
  featured?: boolean
}

const photos: GalleryPhoto[] = [
  {
    src: "/au-nature/salon-trapezaria.jpeg",
    alt: "Просторна обща зала с трапезария, камина и билярд",
    className: "col-span-2 row-span-2",
  },
  {
    src: "/au-nature/masa-cvetya.jpeg",
    alt: "Маса с цветя и свещ в трапезарията",
    className: "row-span-2",
  },
  {
    src: "/au-nature/dzhakuzi-nosht.jpeg",
    alt: "Джакузи под дървена беседка с цветни светлини вечер",
    className: "row-span-2",
  },
  {
    src: "/au-nature/salon-biliard.jpeg",
    alt: "Билярд, камина и зона за отдих в общата зала",
    className: "col-span-2",
  },
  {
    src: "/au-nature/salon-vecher.jpeg",
    alt: "Трапезария на свещи с бели хортензии",
    className: "col-span-2",
  },
  {
    src: "/au-nature/dvor-hamak.jpeg",
    alt: "Зелен двор с хамак, люлка и веранда пред къщата",
    className: "col-span-2 row-span-2",
  },
  {
    src: "/au-nature/dzhakuzi-den.jpeg",
    alt: "Джакузи в градината през деня",
    className: "row-span-2",
  },
  {
    src: "/au-nature/veranda-ratan.jpeg",
    alt: "Каменна веранда с ратанови мебели и чадъри",
    className: "",
  },
  {
    src: "/au-nature/dzhakuzi-besedka.jpeg",
    alt: "Беседка с джакузи и ловци на сънища",
    className: "",
  },
  {
    src: "/au-nature/salon-divan.jpeg",
    alt: "Мек диван и дълга маса в общата зала",
    className: "col-span-2",
  },
  {
    src: "/au-nature/kushtata-otpred.jpeg",
    alt: "Къща за гости Au Nature, обградена от зеленина",
    className: "col-span-2",
  },
]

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

            <h2 className="text-balance font-serif text-4xl font-light text-[#3A2A25] sm:text-5xl">
              Апартаменти и стаи
            </h2>
          </div>

          <RoomsPhotoGallery photos={photos} />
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

      <BookingModal isOpen={isBookingModalOpen} onClose={closeBookingModal} />
    </main>
  )
}
