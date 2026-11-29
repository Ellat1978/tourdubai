import Link from "next/link";
import { MessageCircle, Ticket, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/tickets";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-white shadow-sm transition group-hover:bg-sky-700">
            <Ticket className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-lg font-extrabold tracking-tight text-slate-900 leading-none">
              Tour<span className="text-sky-600">Dubai</span>.ru
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block mt-0.5">
              Билеты в ОАЭ в рублях
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <Link href="/#catalog" className="transition hover:text-sky-600">
            Все билеты
          </Link>
          <Link href="/#benefits" className="transition hover:text-sky-600">
            Как мы работаем
          </Link>
          <Link href="/#faq" className="transition hover:text-sky-600">
            Частые вопросы
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE_CONFIG.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 sm:text-sm"
          >
            <Send className="h-4 w-4 text-sky-600" />
            <span className="hidden sm:inline">Telegram</span>
          </a>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
