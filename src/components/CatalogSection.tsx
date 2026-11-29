"use client";

import { useMemo } from "react";
import {
  Search,
  Sparkles,
  Building2,
  Landmark,
  Ticket,
  Waves,
  Compass,
  MapPin,
} from "lucide-react";
import { CATEGORIES, Category, Emirate, TICKETS } from "@/data/tickets";
import TicketCard from "./TicketCard";

interface CatalogSectionProps {
  aedRate: number;
  selectedEmirate: Emirate;
  onSelectEmirate: (emirate: Emirate) => void;
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const EMIRATES: { label: string; value: Emirate }[] = [
  { label: "Все эмираты", value: "Все" },
  { label: "Дубай", value: "Дубай" },
  { label: "Абу-Даби", value: "Абу-Даби" },
];

function getCategoryIcon(category: Category) {
  switch (category) {
    case "Все":
      return <Sparkles className="h-4 w-4" />;
    case "Смотровые площадки":
      return <Building2 className="h-4 w-4" />;
    case "Музеи":
      return <Landmark className="h-4 w-4" />;
    case "Тематические парки":
      return <Ticket className="h-4 w-4" />;
    case "Аквапарки":
      return <Waves className="h-4 w-4" />;
    case "Сафари и туры":
      return <Compass className="h-4 w-4" />;
  }
}

export default function CatalogSection({
  aedRate,
  selectedEmirate,
  onSelectEmirate,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: CatalogSectionProps) {
  const filteredTickets = useMemo(() => {
    return TICKETS.filter((ticket) => {
      const matchesEmirate =
        selectedEmirate === "Все" || ticket.emirate === selectedEmirate;
      const matchesCategory =
        selectedCategory === "Все" || ticket.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        ticket.title.toLowerCase().includes(q) ||
        ticket.subtitle.toLowerCase().includes(q) ||
        ticket.location.toLowerCase().includes(q) ||
        ticket.emirate.toLowerCase().includes(q);
      return matchesEmirate && matchesCategory && matchesSearch;
    });
  }, [selectedEmirate, selectedCategory, searchQuery]);

  return (
    <section
      id="catalog"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Каталог билетов и экскурсий
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Найдено предложений:{" "}
            <span className="font-bold text-slate-900">
              {filteredTickets.length}
            </span>{" "}
            • Цены в рублях с учётом актуального курса
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
            {EMIRATES.map((em) => {
              const active = selectedEmirate === em.value;
              return (
                <button
                  key={em.value}
                  type="button"
                  onClick={() => onSelectEmirate(em.value)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                    active
                      ? "bg-slate-900 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {em.value !== "Все" && <MapPin className="h-3.5 w-3.5" />}
                  {em.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Поиск по названию..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                isActive
                  ? "bg-sky-600 text-white shadow-md shadow-sky-600/20"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-sky-700"
              }`}
            >
              {getCategoryIcon(category)}
              <span>{category}</span>
            </button>
          );
        })}
      </div>

      {filteredTickets.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTickets.map((ticket) => (
            <TicketCard key={ticket.slug} ticket={ticket} aedRate={aedRate} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-semibold text-slate-700">
            По вашему запросу ничего не найдено
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectEmirate("Все");
              onSelectCategory("Все");
              onSearchChange("");
            }}
            className="mt-3 rounded-xl bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-100"
          >
            Сбросить фильтры
          </button>
        </div>
      )}
    </section>
  );
}
