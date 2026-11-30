"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle, Ticket, Send, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/tickets";

const NAV_LINKS = [
  { href: "/#catalog", label: "Билеты" },
  { href: "/#excursions", label: "Экскурсии и трансферы" },
  { href: "/#pdf-catalogs", label: "PDF-каталоги" },
  { href: "/#faq", label: "Вопросы" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-white shadow-sm transition group-hover:bg-sky-700">
            <Ticket className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-lg font-extrabold leading-none tracking-tight text-slate-900">
              Tour<span className="text-sky-600">Dubai</span>.ru
            </span>
            <span className="mt-0.5 hidden text-[11px] font-medium text-slate-500 sm:block">
              Shantours • Билеты и экскурсии в ОАЭ
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-sky-600">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={SITE_CONFIG.telegramUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 sm:text-sm">
            <Send className="h-4 w-4 text-sky-600" />
            <span className="hidden sm:inline">Telegram</span>
          </a>
          <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 sm:text-sm">
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-sky-50 hover:text-sky-700"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
