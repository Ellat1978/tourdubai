import Link from "next/link";
import {
  CreditCard,
  Zap,
  Headphones,
  ShieldCheck,
  ArrowDown,
} from "lucide-react";
import CatalogSection from "@/components/CatalogSection";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
              ОАЭ • Сезон 2026
            </span>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight">
              Билеты в парки и экскурсии Дубая{" "}
              <span className="text-sky-400">с оплатой в рублях</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Официальные электронные билеты в Бурдж-Халифа, Музей Будущего,
              Atlantis, Ferrari World и на сафари. Принимаем карты РФ и СБП,
              поддержка в WhatsApp и Telegram.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400"
              >
                Выбрать билеты
                <ArrowDown className="h-4 w-4" />
              </a>
              <Link
                href="/tickets/burj-khalifa"
                className="inline-flex items-center rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Бурдж-Халифа от 5 050 ₽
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

      <CatalogSection />

      <section id="faq" className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Частые вопросы
          </h2>
          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="text-base font-bold text-slate-900">
                Как я получу билеты после заказа?
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Мы отправляем официальный электронный билет с QR-кодом (PDF) на
                ваш Email и дублируем в WhatsApp или Telegram. Печатать ничего
                не нужно — просто покажите экран телефона на входе в парк.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="text-base font-bold text-slate-900">
                За сколько дней лучше покупать билеты?
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                В Музей Будущего и на закат в Бурдж-Халифа (16:00–18:30) билеты
                лучше бронировать за 5–10 дней. В аквапарк Atlantis, Ferrari
                World, IMG Worlds и на пустынное сафари можно оформить заказ
                даже за 1 день до визита.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="text-base font-bold text-slate-900">
                Можно ли заказать индивидуальный трансфер до парка?
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Да, при оформлении билета напишите в комментарии название вашего
                отеля в Дубае, и мы организуем комфортный трансфер туда и
                обратно.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
