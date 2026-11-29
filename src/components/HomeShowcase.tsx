"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  CreditCard,
  Zap,
  ShieldCheck,
  Headphones,
  ArrowRight,
  MapPin,
  Star,
} from "lucide-react";
import {
  Category,
  Emirate,
  TICKETS,
  formatRub,
  getMinAdultPriceRub,
} from "@/data/tickets";
import CatalogSection from "./CatalogSection";

interface HomeShowcaseProps {
  aedRate: number;
  cbrRate: number;
}

const QUICK_TAGS = [
  { label: "Бурдж-Халифа", query: "Бурдж" },
  { label: "Музей Будущего", query: "Музей" },
  { label: "Ferrari World", query: "Ferrari" },
  { label: "Аквапарк Atlantis", query: "Atlantis" },
  { label: "Сафари", query: "Сафари" },
];

export default function HomeShowcase({ aedRate, cbrRate }: HomeShowcaseProps) {
  const [selectedEmirate, setSelectedEmirate] = useState<Emirate>("Все");
  const [selectedCategory, setSelectedCategory] = useState<Category>("Все");
  const [searchQuery, setSearchQuery] = useState("");

  const burjTicket =
    TICKETS.find((t) => t.slug === "burj-khalifa") || TICKETS[0];
  const burjMinPrice = getMinAdultPriceRub(burjTicket, aedRate);

  const dubaiCount = TICKETS.filter((t) => t.emirate === "Дубай").length;
  const abuDhabiCount = TICKETS.filter((t) => t.emirate === "Абу-Даби").length;

  function scrollToCatalog() {
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  function handleHeroSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    scrollToCatalog();
  }

  function handleQuickTag(q: string) {
    setSelectedEmirate("Все");
    setSelectedCategory("Все");
    setSearchQuery(q);
    scrollToCatalog();
  }

  function handleEmirateCardClick(emirate: Exclude<Emirate, "Все">) {
    setSelectedEmirate(emirate);
    setSelectedCategory("Все");
    setSearchQuery("");
    scrollToCatalog();
  }

  return (
    <>
      <section className="relative overflow-hidden bg-slate-900 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-dubai.jpg"
          alt="Панорама Дубая"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/70 to-slate-950/90" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-sky-200 backdrop-blur-md">
              <span>Официальные билеты в ОАЭ</span>
              <span className="text-white/40">•</span>
              <span>
                Курс ЦБ {cbrRate.toFixed(2)} ₽ (+5%):{" "}
                <strong className="text-white">
                  {aedRate.toFixed(2)} ₽/AED
                </strong>
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Билеты в парки и экскурсии Дубая{" "}
              <span className="text-sky-400">в рублях</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Бурдж-Халифа, Музей Будущего, Atlantis, Ferrari World и сафари.
              Оплата российскими картами и СБП, QR-билеты в WhatsApp и на Email.
            </p>

            <form
              onSubmit={handleHeroSearchSubmit}
              className="mt-8 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Куда хотите пойти? Например: Бурдж-Халифа, Аквапарк..."
                  className="w-full rounded-xl py-3 pl-11 pr-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-sky-700 sm:text-base"
              >
                Найти билеты
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-medium text-slate-300">
                Часто ищут:
              </span>
              {QUICK_TAGS.map((tag) => (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => handleQuickTag(tag.query)}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/25"
                >
                  {tag.label}
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-slate-200 sm:text-sm">
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span>4.9 средняя оценка (2 300+ отзывов)</span>
              </div>
              <div>Официальные партнёры парков</div>
              <Link
                href="/tickets/burj-khalifa"
                className="font-semibold text-sky-300 underline decoration-sky-400/50 underline-offset-4 hover:text-white"
              >
                Бурдж-Халифа от {formatRub(burjMinPrice)} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="benefits" className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Оплата картами РФ и СБП
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Не нужна зарубежная карта или обмен валюты
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Быстрая выдача билетов
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                QR-ваучеры приходят в WhatsApp и на Email за 15–30 мин
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                100% официальные билеты
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Прямые партнёры парков развлечений в ОАЭ
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Живая поддержка 7 дней
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Поможем выбрать время, шаттл и подскажем дорогу
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <button
            type="button"
            onClick={() => handleEmirateCardClick("Дубай")}
            className="group relative flex h-48 items-end overflow-hidden rounded-2xl bg-slate-900 p-6 text-left shadow-md transition hover:shadow-xl sm:h-56"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/burj-khalifa.jpg"
              alt="Дубай"
              className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-transparent" />
            <div className="relative flex w-full items-end justify-between text-white">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
                  <MapPin className="h-3 w-3" /> {dubaiCount} направлений
                </span>
                <h3 className="mt-2 text-2xl font-extrabold">Билеты в Дубае</h3>
                <p className="mt-0.5 text-xs text-slate-200 sm:text-sm">
                  Бурдж-Халифа, Музей Будущего, Atlantis, IMG, Сафари
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-900 transition group-hover:bg-sky-500 group-hover:text-white">
                <ArrowRight className="h-5 w-5" />
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleEmirateCardClick("Абу-Даби")}
            className="group relative flex h-48 items-end overflow-hidden rounded-2xl bg-slate-900 p-6 text-left shadow-md transition hover:shadow-xl sm:h-56"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/ferrari-world.jpg"
              alt="Абу-Даби"
              className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-transparent" />
            <div className="relative flex w-full items-end justify-between text-white">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
                  <MapPin className="h-3 w-3" /> {abuDhabiCount} направление (+ комбо)
                </span>
                <h3 className="mt-2 text-2xl font-extrabold">
                  Парки Абу-Даби (о. Яс)
                </h3>
                <p className="mt-0.5 text-xs text-slate-200 sm:text-sm">
                  Ferrari World, комбо 2 парка и бесплатный шаттл из Дубая
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-900 transition group-hover:bg-sky-500 group-hover:text-white">
                <ArrowRight className="h-5 w-5" />
              </span>
            </div>
          </button>
        </div>
      </section>

      <CatalogSection
        aedRate={aedRate}
        selectedEmirate={selectedEmirate}
        onSelectEmirate={setSelectedEmirate}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
    </>
  );
}
