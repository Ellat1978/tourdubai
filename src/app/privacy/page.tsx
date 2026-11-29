import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/data/tickets";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: `Политика обработки персональных данных сервиса ${SITE_CONFIG.domain}.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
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
        Политика конфиденциальности
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Актуальная редакция для сервиса {SITE_CONFIG.domain}
      </p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 sm:p-8">
        <section>
          <h2 className="text-base font-bold text-slate-900">
            1. Общие положения
          </h2>
          <p className="mt-2">
            Настоящая Политика определяет порядок обработки и защиты
            персональных данных пользователей сайта {SITE_CONFIG.domain} в
            соответствии с Федеральным законом № 152-ФЗ «О персональных данных».
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">
            2. Какие данные мы собираем
          </h2>
          <p className="mt-2">
            При оформлении заявки на билеты или экскурсии пользователь
            добровольно предоставляет: имя и фамилию (для оформления именного
            ваучера), номер телефона (WhatsApp/Telegram), адрес электронной
            почты и комментарий к заказу (например, название отеля для
            трансфера).
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">
            3. Цели обработки данных
          </h2>
          <p className="mt-2">
            Данные используются исключительно для оформления электронных билетов
            в парки и экскурсии ОАЭ, направления счёта на оплату, отправки
            PDF-ваучеров с QR-кодами и поддержки туриста до и во время поездки.
            Данные не передаются третьим лицам, за исключением партнёров-парков
            в объёме, необходимом для выпуска билета.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">
            4. Контакты оператора
          </h2>
          <p className="mt-2">
            По всем вопросам обработки или удаления персональных данных
            обращайтесь на электронную почту{" "}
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
