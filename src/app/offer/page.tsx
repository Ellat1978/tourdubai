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
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-600 hover:text-sky-700"
      >
        <ArrowLeft className="h-4 w-4" />
        На главную
      </Link>

      <h1 className="mt-4 text-3xl font-extrabold text-slate-900">
        Публичная оферта и условия заказа
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Условия оказания услуг по бронированию билетов на {SITE_CONFIG.domain}
      </p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 sm:p-8">
        <section>
          <h2 className="text-base font-bold text-slate-900">
            1. Предмет договора
          </h2>
          <p className="mt-2">
            Сервис {SITE_CONFIG.domain} оказывает услуги по подбору,
            бронированию и выдаче официальных электронных билетов и ваучеров на
            посещение достопримечательностей, тематических парков и экскурсий в
            ОАЭ.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">
            2. Порядок оформления и оплаты
          </h2>
          <p className="mt-2">
            Стоимость билетов на сайте рассчитывается в рублях. После отправки
            заявки менеджер подтверждает наличие выбранных слотов/дат и
            направляет ссылку на оплату (карты РФ, СБП). После подтверждения
            оплаты электронные билеты с QR-кодом направляются в WhatsApp,
            Telegram и на Email клиента.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">
            3. Правила отмены и переноса
          </h2>
          <p className="mt-2">
            Большинство билетов на конкретную дату и время (включая Бурдж-Халифа
            и Музей Будущего) являются невозвратными согласно правилам парков
            ОАЭ. Условия отмены экскурсий и трансферов зависят от конкретного
            тарифа и указываются в описании услуги.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">
            4. Реквизиты и поддержка
          </h2>
          <p className="mt-2">
            Поддержка клиентов: {SITE_CONFIG.workHours}, Email:{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold text-sky-600 hover:underline"
            >
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
