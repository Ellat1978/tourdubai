"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { CATEGORIES, Category, TICKETS } from "@/data/tickets";
import TicketCard from "./TicketCard";

export default function CatalogSection() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("Все");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTickets = useMemo(() => {
    return TICKETS.filter((ticket) => {
      const matchesCategory =
        selectedCategory === "Все" || ticket.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        ticket.title.toLowerCase().includes(q) ||
        ticket.subtitle.toLowerCase().includes(q) ||
        ticket.location.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="catalog" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Популярные билеты и экскурсии
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Выберите достопримечательность, дату и удобный тариф
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Поиск: Бурдж, Аквапарк, Сафари..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
        </div>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? "bg-sky-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-sky-700"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filteredTickets.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTickets.map((ticket) => (
            <TicketCard key={ticket.slug} ticket={ticket} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
          <p className="text-base font-semibold text-slate-700">
            По вашему запросу ничего не найдено
          </p>
          <button
            onClick={() => {
              setSelectedCategory("Все");
              setSearchQuery("");
            }}
            className="mt-3 text-sm font-semibold text-sky-600 hover:underline"
          >
            Сбросить фильтры
          </button>
        </div>
      )}
    </section>
  );
}
