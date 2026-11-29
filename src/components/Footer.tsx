import Link from "next/link";
import { Ticket, MessageCircle, Send, Phone, Mail, Clock, ExternalLink } from "lucide-react";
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
              <span className="text-lg font-extrabold tracking-tight">Tour<span className="text-sky-400">Dubai</span>.ru</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              Официальные билеты в парки, экскурсии из всех эмиратов ОАЭ, сафари и трансферы с оплатой в рублях ({SITE_CONFIG.seasonLabel}).
            </p>
            <p className="mt-3 text-xs text-slate-400">
              {SITE_CONFIG.legalEntity}<br />ИНН {SITE_CONFIG.inn}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Популярное</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/tickets/burj-khalifa" className="transition hover:text-sky-400">Бурдж-Халифа (At The Top)</Link></li>
              <li><Link href="/tickets/museum-of-the-future" className="transition hover:text-sky-400">Музей Будущего</Link></li>
              <li><Link href="/tickets/aquaventure-atlantis" className="transition hover:text-sky-400">Аквапарк Atlantis Aquaventure</Link></li>
              <li><Link href="/tickets/ferrari-world" className="transition hover:text-sky-400">Ferrari World Abu Dhabi</Link></li>
              <li><Link href="/#excursions" className="transition hover:text-sky-400">Экскурсии из отелей ОАЭ</Link></li>
              <li><Link href="/#pdf-catalogs" className="transition hover:text-sky-400">Скачать PDF-каталоги</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Контакты и соцсети</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5"><Clock className="h-4 w-4 shrink-0 text-sky-400" /><span>{SITE_CONFIG.workHours}</span></li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sky-400" />
                <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">{SITE_CONFIG.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">{SITE_CONFIG.email}</a>
              </li>
              <li className="flex flex-wrap items-center gap-2 pt-1">
                <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a href={SITE_CONFIG.telegramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-700">
                  <Send className="h-4 w-4" /> {SITE_CONFIG.telegramHandle}
                </a>
                <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700">
                  Instagram <ExternalLink className="h-3 w-3" />
                </a>
                <a href={SITE_CONFIG.vkUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700">
                  ВКонтакте <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© {new Date().getFullYear()} {SITE_CONFIG.domain}. Все права защищены.</span>
            <Link href="/offer" className="hover:text-slate-300">Публичная оферта</Link>
            <Link href="/privacy" className="hover:text-slate-300">Политика конфиденциальности</Link>
          </div>
          <p>{SITE_CONFIG.legalEntity} • ИНН {SITE_CONFIG.inn}</p>
        </div>
      </div>
    </footer>
  );
}
