"use client";

import { useMemo, useState } from "react";
import { Search, Sparkles, Building2, Landmark, Ticket, Waves, Compass, MapPin, Star, Plane, ArrowRight, ChevronDown } from "lucide-react";
import { CATEGORIES, Category, Emirate, TICKETS } from "@/data/tickets";
import { DepartureRegionId } from "@/data/excursions";
import TicketCard from "./TicketCard";

interface CatalogSectionProps {
  usdRate: number;
  selectedEmirate: Emirate;
  onSelectEmirate: (emirate: Emirate) => void;
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenRegionExcursions: (regionId: DepartureRegionId) => void;
}

const EMIRATES: { label: string; value: Emirate }[] = [
  { label: "Все эмираты", value: "Все" },
  { label: "Дубай", value: "Дубай" },
  { label: "Абу-Даби", value: "Абу-Даби" },
];

const DEPARTURE_LINKS: { label: string; regionId: DepartureRegionId }[] = [
  { label: "Фуджейра", regionId: "fujairah" },
  { label: "Рас-Аль-Хайма / УАК", regionId: "rak" },
  { label: "Дубай, Шарджа, Аджман", regionId: "dubai" },
  { label: "Абу-Даби", regionId: "abu-dhabi" },
];

function getCategoryIcon(category: Category) {
  switch (category) {
    case "Все": return <Sparkles className="h-4 w-4" />;
    case "Смотровые площадки": return <Building2 className="h-4 w-4" />;
    case "Тематические парки": return <Ticket className="h-4 w-4" />;
    case "Аквапарки": return <Waves className="h-4 w-4" />;
    case "Музеи и иммерсив": return <Landmark className="h-4 w-4" />;
    case "Зоопарки и природа": return <Compass className="h-4 w-4" />;
    case "Шоу и круизы": return <Star className="h-4 w-4" />;
    case "Экстрим, воздух и море": return <Plane className="h-4 w-4" />;
  }
}

const PAGE_SIZE = 12;

export default function CatalogSection({
  usdRate, selectedEmirate, onSelectEmirate, selectedCategory, onSelectCategory, searchQuery, onSearchChange, onOpenRegionExcursions,
}: CatalogSectionProps) {
  const filterKey = `${selectedEmirate}|${selectedCategory}|${searchQuery.trim().toLowerCase()}`;
  const [visibleState, setVisibleState] = useState<{ key: string; count: number }>({
    key: filterKey,
    count: PAGE_SIZE,
  });

  const visibleCount = visibleState.key === filterKey ? visibleState.count : PAGE_SIZE;

  const filteredTickets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TICKETS.filter((ticket) => {
      const okEm = selectedEmirate === "Все" || ticket.emirate === selectedEmirate;
      const okCat = selectedCategory === "Все" || ticket.category === selectedCategory;
      const okSearch = !q || ticket.title.toLowerCase().includes(q) || ticket.subtitle.toLowerCase().includes(q) || ticket.location.toLowerCase().includes(q);
      return okEm && okCat && okSearch;
    });
  }, [selectedEmirate, selectedCategory, searchQuery]);

  const visibleTickets = filteredTickets.slice(0, visibleCount);
  const remainingCount = filteredTickets.length - visibleTickets.length;

  return (
    <section id="catalog" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Билеты и развлечения (без трансфера)</h2>
          <p className="mt-1 text-sm text-slate-600">
            Найдено: <span className="font-bold text-slate-900">{filteredTickets.length}</span> • Цены в рублях по курсу USD ЦБ РФ + 5%
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
            {EMIRATES.map((em) => (
              <button key={em.value} type="button" onClick={() => onSelectEmirate(em.value)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition sm:text-sm ${selectedEmirate === em.value ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"}`}>
                {em.value !== "Все" && <MapPin className="h-3.5 w-3.5" />}{em.label}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input type="text" value={searchQuery} onChange={(e) => onSearchChange(e.target.value)} placeholder="Поиск парка или шоу..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none" />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5">
        <span className="text-xs font-bold text-amber-900">Туры с трансфером из отелей:</span>
        {DEPARTURE_LINKS.map((item) => (
          <button key={item.label} type="button" onClick={() => onOpenRegionExcursions(item.regionId)}
            className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-800 shadow-2xs transition hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700">
            <MapPin className="h-3 w-3 text-amber-600" />
            <span>{item.label}</span>
            <ArrowRight className="h-3 w-3 text-slate-400" />
          </button>
        ))}
      </div>

      <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
        {CATEGORIES.map((category) => (
          <button key={category} type="button" onClick={() => onSelectCategory(category)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${selectedCategory === category ? "bg-sky-600 text-white shadow-md shadow-sky-600/20" : "border border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-sky-700"}`}>
            {getCategoryIcon(category)}<span>{category}</span>
          </button>
        ))}
      </div>

      {filteredTickets.length > 0 ? (
        <>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTickets.map((ticket) => <TicketCard key={ticket.slug} ticket={ticket} usdRate={usdRate} />)}
          </div>
          {remainingCount > 0 && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleState({ key: filterKey, count: visibleCount + PAGE_SIZE })}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-800 shadow-xs transition hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700"
              >
                <ChevronDown className="h-4 w-4 text-sky-600" />
                Показать ещё (осталось {remainingCount})
              </button>
              {remainingCount > PAGE_SIZE && (
                <button
                  type="button"
                  onClick={() => setVisibleState({ key: filterKey, count: filteredTickets.length })}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition hover:text-sky-700"
                >
                  Показать все {filteredTickets.length}
                </button>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-semibold text-slate-700">По вашему запросу ничего не найдено</p>
          <button type="button" onClick={() => { onSelectEmirate("Все"); onSelectCategory("Все"); onSearchChange(""); }}
            className="mt-3 rounded-xl bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-100">Сбросить фильтры</button>
        </div>
      )}
    </section>
  );
}
