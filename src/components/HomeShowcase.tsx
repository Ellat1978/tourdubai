"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, CreditCard, Zap, ShieldCheck, Headphones, ArrowRight, MapPin, Star, Compass, FileDown,
} from "lucide-react";
import { Category, Emirate, TICKETS, formatRub, getMinAdultPriceRub } from "@/data/tickets";
import { DepartureRegionId } from "@/data/excursions";
import CatalogSection from "./CatalogSection";
import ExcursionsSection from "./ExcursionsSection";
import PdfCatalogsSection from "./PdfCatalogsSection";

interface HomeShowcaseProps {
  usdRate: number;
  cbrRate: number;
}

const QUICK_TAGS = [
  { label: "Бурдж-Халифа", query: "Бурдж" },
  { label: "Музей Будущего", query: "Музей Будущего" },
  { label: "Ferrari World", query: "Ferrari" },
  { label: "Atlantis", query: "Atlantis" },
  { label: "La Perle", query: "La Perle" },
  { label: "Вертолёты", query: "вертолёт" },
];

export default function HomeShowcase({ usdRate, cbrRate }: HomeShowcaseProps) {
  const [selectedEmirate, setSelectedEmirate] = useState<Emirate>("Все");
  const [selectedCategory, setSelectedCategory] = useState<Category>("Все");
  const [searchQuery, setSearchQuery] = useState("");
  const [regionId, setRegionId] = useState<DepartureRegionId>("dubai");

  const burjTicket = TICKETS.find((t) => t.slug === "burj-khalifa") || TICKETS[0];
  const burjMinPrice = getMinAdultPriceRub(burjTicket, usdRate);
  const dubaiCount = TICKETS.filter((t) => t.emirate === "Дубай").length;
  const abuDhabiCount = TICKETS.filter((t) => t.emirate === "Абу-Даби").length;

  function scrollToId(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  function handleOpenRegion(id: DepartureRegionId) {
    setRegionId(id);
    scrollToId("excursions");
  }

  return (
    <>
      <section className="relative overflow-hidden bg-slate-900 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero-dubai.jpg" alt="Панорама Дубая" className="absolute inset-0 h-full w-full object-cover object-center opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/70 to-slate-950/90" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-sky-200 backdrop-blur-md">
              <span>Сезон 2026–2027 • {TICKETS.length} билетов и все экскурсии ОАЭ</span>
              <span className="text-white/40">•</span>
              <span>Курс ЦБ {cbrRate.toFixed(2)} ₽ (+5%): <strong className="text-white">{usdRate.toFixed(2)} ₽/$</strong></span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Билеты и экскурсии в Дубае <span className="text-sky-400">в рублях</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              45+ парков, смотровых и развлечений, а также экскурсии, сафари, яхты и трансферы из Дубая, Абу-Даби, Рас-Аль-Хаймы и Фуджейры.
            </p>

            <form onSubmit={(e) => { e.preventDefault(); scrollToId("catalog"); }}
              className="mt-8 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Куда хотите пойти? Например: Бурдж-Халифа, La Perle, Яхта..."
                  className="w-full rounded-xl py-3 pl-11 pr-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base" />
              </div>
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-sky-700 sm:text-base">
                Найти билеты <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {QUICK_TAGS.map((tag) => (
                <button key={tag.label} type="button" onClick={() => { setSelectedEmirate("Все"); setSelectedCategory("Все"); setSearchQuery(tag.query); scrollToId("catalog"); }}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/25">
                  {tag.label}
                </button>
              ))}
              <button type="button" onClick={() => handleOpenRegion("fujairah")}
                className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white transition hover:bg-amber-400">
                <Compass className="h-3.5 w-3.5" /> Туры из Фуджейры
              </button>
              <button type="button" onClick={() => scrollToId("pdf-catalogs")}
                className="inline-flex items-center gap-1 rounded-full border border-sky-300/40 bg-sky-500/20 px-3 py-1 text-xs font-bold text-sky-100 transition hover:bg-sky-500/35">
                <FileDown className="h-3.5 w-3.5" /> PDF-каталоги
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-slate-200 sm:text-sm">
              <div className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /><span>4.9 средняя оценка</span></div>
              <div>Официальные партнёры</div>
              <Link href="/tickets/burj-khalifa" className="font-semibold text-sky-300 underline decoration-sky-400/50 underline-offset-4 hover:text-white">
                Бурдж-Халифа от {formatRub(burjMinPrice)} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="benefits" className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-start gap-3.5"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600"><CreditCard className="h-5 w-5" /></div><div><h3 className="text-sm font-bold text-slate-900">Оплата в рублях (РФ / СБП)</h3><p className="mt-0.5 text-xs text-slate-500">Пересчёт USD по курсу ЦБ РФ + 5%</p></div></div>
          <div className="flex items-start gap-3.5"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><Zap className="h-5 w-5" /></div><div><h3 className="text-sm font-bold text-slate-900">Быстрая выдача QR-билетов</h3><p className="mt-0.5 text-xs text-slate-500">В WhatsApp, Telegram и на Email за 15–30 мин</p></div></div>
          <div className="flex items-start gap-3.5"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600"><ShieldCheck className="h-5 w-5" /></div><div><h3 className="text-sm font-bold text-slate-900">100% официальные билеты</h3><p className="mt-0.5 text-xs text-slate-500">Прямые контракты и проверенные туры</p></div></div>
          <div className="flex items-start gap-3.5"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600"><Headphones className="h-5 w-5" /></div><div><h3 className="text-sm font-bold text-slate-900">Поддержка 7 дней в неделю</h3><p className="mt-0.5 text-xs text-slate-500">Подберём время, трансфер и отель сбора</p></div></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <button type="button" onClick={() => { setSelectedEmirate("Дубай"); setSelectedCategory("Все"); setSearchQuery(""); scrollToId("catalog"); }}
            className="group relative flex h-48 items-end overflow-hidden rounded-2xl bg-slate-900 p-6 text-left shadow-md transition hover:shadow-xl sm:h-56">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/burj-khalifa.jpg" alt="Дубай" className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-transparent" />
            <div className="relative flex w-full items-end justify-between text-white">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm"><MapPin className="h-3 w-3" /> {dubaiCount} билетов</span>
                <h3 className="mt-2 text-2xl font-extrabold">Билеты в Дубае</h3>
                <p className="mt-0.5 text-xs text-slate-200 sm:text-sm">Бурдж-Халифа, Atlantis, La Perle, Dubai Parks, вертолёты</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-900 transition group-hover:bg-sky-500 group-hover:text-white"><ArrowRight className="h-5 w-5" /></span>
            </div>
          </button>

          <button type="button" onClick={() => { setSelectedEmirate("Абу-Даби"); setSelectedCategory("Все"); setSearchQuery(""); scrollToId("catalog"); }}
            className="group relative flex h-48 items-end overflow-hidden rounded-2xl bg-slate-900 p-6 text-left shadow-md transition hover:shadow-xl sm:h-56">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/ferrari-world.jpg" alt="Абу-Даби" className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-transparent" />
            <div className="relative flex w-full items-end justify-between text-white">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm"><MapPin className="h-3 w-3" /> {abuDhabiCount} билетов</span>
                <h3 className="mt-2 text-2xl font-extrabold">Парки и музеи Абу-Даби</h3>
                <p className="mt-0.5 text-xs text-slate-200 sm:text-sm">Ferrari World, Warner Bros., SeaWorld, Лувр, Qasr Al Watan, teamLab</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-900 transition group-hover:bg-sky-500 group-hover:text-white"><ArrowRight className="h-5 w-5" /></span>
            </div>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { id: "fujairah" as DepartureRegionId, title: "Экскурсии из Фуджейры", sub: "Обзорные, Оман, дайвинг, сафари и расписание сборов" },
            { id: "rak" as DepartureRegionId, title: "Из Рас-Аль-Хаймы и УАК", sub: "Дубай, Абу-Даби, Оман, воздушный шар, сафари" },
            { id: "dubai" as DepartureRegionId, title: "Из Дубая, Шарджи и Аджмана", sub: "Все туры с трансфером, круизы, сафари и яхты" },
          ].map((card) => (
            <button key={card.id} type="button" onClick={() => handleOpenRegion(card.id)}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition hover:border-sky-300 hover:shadow-md">
              <div>
                <div className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900 group-hover:text-sky-700">
                  <MapPin className="h-4 w-4 shrink-0 text-amber-500" />
                  <span>{card.title}</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-sky-600" />
            </button>
          ))}
        </div>
      </section>

      <CatalogSection usdRate={usdRate} selectedEmirate={selectedEmirate} onSelectEmirate={setSelectedEmirate}
        selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} searchQuery={searchQuery} onSearchChange={setSearchQuery}
        onOpenRegionExcursions={handleOpenRegion} />
      <ExcursionsSection usdRate={usdRate} regionId={regionId} onRegionChange={setRegionId} />
      <PdfCatalogsSection />
    </>
  );
}
