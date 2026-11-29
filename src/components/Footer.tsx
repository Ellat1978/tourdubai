import Link from "next/link";
import { Ticket, MessageCircle, Send, Mail, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/data/tickets";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2.5 text-white">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600">
                <Ticket className="h-5 w-5" />
              </div>
              <span className="text-lg font-extrabold tracking-tight">
                Tour<span className="text-sky-400">Dubai</span>.ru
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              Официальные электронные билеты в парки развлечений, музеи и на экскурсии в Дубае и Абу-Даби с оплатой российскими картами.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Популярные направления
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/tickets/burj-khalifa" className="hover:text-sky-400 transition">
                  Бурдж-Халифа (At The Top)
                </Link>
              </li>
              <li>
                <Link href="/tickets/museum-of-the-future" className="hover:text-sky-400 transition">
                  Музей Будущего
                </Link>
              </li>
              <li>
                <Link href="/tickets/aquaventure-atlantis" className="hover:text-sky-400 transition">
                  Аквапарк Atlantis Aquaventure
                </Link>
              </li>
              <li>
                <Link href="/tickets/ferrari-world" className="hover:text-sky-400 transition">
                  Ferrari World Abu Dhabi
                </Link>
              </li>
              <li>
                <Link href="/tickets/desert-safari" className="hover:text-sky-400 transition">
                  Пустынное сафари в Дубае
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Поддержка туристов
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-sky-400 shrink-0" />
                <span>{SITE_CONFIG.workHours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-sky-400 shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3 pt-2">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={SITE_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition"
                >
                  <Send className="h-4 w-4" />
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.domain}. Все права защищены.</p>
          <p>
            ИП / ООО «Ваши реквизиты» • Приём оплаты: МИР, Visa, MasterCard, СБП
          </p>
        </div>
      </div>
    </footer>
  );
}
