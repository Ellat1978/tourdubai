import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/data/tickets";

export const metadata: Metadata = {
  title: "Публичная оферта и условия заказа",
  description: `Условия бронирования, оплаты в рублях и возврата электронных билетов на ${SITE_CONFIG.domain}.`,
  alternates: { canonical: "/offer" },
};

export default function OfferPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-600 hover:text-sky-700">
        <ArrowLeft className="h-4 w-4" /> На главную
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold text-slate-900">Публичная оферта и условия заказа</h1>
      <p className="mt-2 text-sm text-slate-500">Условия оказания услуг на {SITE_CONFIG.domain} ({SITE_CONFIG.legalEntity})</p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 sm:p-8">
        <section>
          <h2 className="text-base font-bold text-slate-900">1. Предмет договора</h2>
          <p className="mt-2">
            {SITE_CONFIG.legalEntity} (ИНН {SITE_CONFIG.inn}) через сервис {SITE_CONFIG.domain} оказывает услуги по подбору,
            бронированию и выдаче официальных электронных билетов, экскурсий, сафари и трансферов в ОАЭ.
          </p>
        </section>
        <section>
          <h2 className="text-base font-bold text-slate-900">2. Порядок оформления и оплаты</h2>
          <p className="mt-2">
            Стоимость на сайте рассчитывается в рублях по актуальному курсу USD ЦБ РФ + 5%. После отправки заявки менеджер
            подтверждает наличие мест/слотов и направляет ссылку или реквизиты для оплаты (карты РФ, СБП). Электронные билеты
            с QR-кодом и подтверждения экскурсий направляются в WhatsApp, Telegram и на Email клиента.
          </p>
        </section>
        <section>
          <h2 className="text-base font-bold text-slate-900">3. Правила отмены и переноса</h2>
          <p className="mt-2">
            Входные билеты на конкретную дату и время (Бурдж-Халифа, Музей Будущего, парки развлечений и др.) являются
            невозвратными согласно правилам парков ОАЭ. Условия отмены экскурсий и индивидуальных трансферов уточняются при подтверждении заказа.
          </p>
        </section>
        <section>
          <h2 className="text-base font-bold text-slate-900">4. Реквизиты и контакты</h2>
          <p className="mt-2">
            {SITE_CONFIG.legalEntity} • ИНН {SITE_CONFIG.inn}<br />
            Поддержка: {SITE_CONFIG.workHours} • WhatsApp / Тел.:{" "}
            <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-600 hover:underline">{SITE_CONFIG.phoneDisplay}</a> • Telegram:{" "}
            <a href={SITE_CONFIG.telegramUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-600 hover:underline">{SITE_CONFIG.telegramHandle}</a> • Email:{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-sky-600 hover:underline">{SITE_CONFIG.email}</a>
          </p>
        </section>
      </div>
    </div>
  );
}
