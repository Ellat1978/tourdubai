import { MessageCircle, Send, Star, Quote } from "lucide-react";
import { getLiveAedRate } from "@/lib/currency";
import { REVIEWS, SITE_CONFIG } from "@/data/tickets";
import { SITE_URL } from "@/lib/site";
import HomeShowcase from "@/components/HomeShowcase";

export const revalidate = 3600;

export default async function HomePage() {
  const rateInfo = await getLiveAedRate();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Как я получу билеты после заказа?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Мы отправляем официальный электронный билет с QR-кодом (PDF) на ваш Email и дублируем в WhatsApp или Telegram. Печатать ничего не нужно — просто покажите экран телефона на входе в парк.",
        },
      },
      {
        "@type": "Question",
        name: "За сколько дней лучше покупать билеты?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "В Музей Будущего и на закат в Бурдж-Халифа (16:00–18:30) билеты лучше бронировать за 5–10 дней. В аквапарк Atlantis, Ferrari World, IMG Worlds и на пустынное сафари можно оформить заказ даже за 1 день до визита.",
        },
      },
      {
        "@type": "Question",
        name: "Можно ли заказать индивидуальный трансфер до парка?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Да, при оформлении билета напишите в комментарии название вашего отеля в Дубае, и мы организуем комфортный трансфер туда и обратно.",
        },
      },
    ],
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: `${SITE_CONFIG.brandName}.ru`,
    url: SITE_URL,
    image: `${SITE_URL}/images/hero-dubai.jpg`,
    email: SITE_CONFIG.email,
    description: SITE_CONFIG.tagline,
    sameAs: [SITE_CONFIG.telegramUrl, SITE_CONFIG.whatsappUrl],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(orgSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <HomeShowcase aedRate={rateInfo.effectiveRate} cbrRate={rateInfo.cbrRate} />

      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
              Просто и без очередей
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Как купить билеты в 4 шага
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Выберите парк и дату",
                desc: "Подберите подходящий тариф, дату визита и количество взрослых/детских билетов.",
              },
              {
                step: "02",
                title: "Оформите заявку",
                desc: "Оставьте контакты для связи — ничего заранее вводить по карте на сайте не нужно.",
              },
              {
                step: "03",
                title: "Оплатите в рублях",
                desc: "Менеджер пришлёт ссылку или реквизиты для оплаты российской картой или по СБП.",
              },
              {
                step: "04",
                title: "Покажите QR-код на входе",
                desc: "Через 15–30 минут официальный PDF-билет придёт в WhatsApp, Telegram и на Email.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-sm font-extrabold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
                Проверено путешественниками
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Отзывы наших туристов
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-xs">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>4.9 из 5 на основе реальных заказов</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-slate-200" />
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                  «{review.text}»
                </p>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="text-sm font-bold text-slate-900">
                    {review.name}{" "}
                    <span className="font-normal text-slate-400">
                      • {review.city}
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-sky-600">
                    {review.park}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-sky-600 to-blue-700 p-8 text-white shadow-lg sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Не знаете, какой тариф или время выбрать?
            </h2>
            <p className="mt-2 text-sm text-sky-100 sm:text-base">
              Напишите нам в WhatsApp или Telegram — подскажем лучшее время для
              заката в Бурдж-Халифа, поможем с шаттлом в Абу-Даби и организуем
              трансфер от вашего отеля.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-emerald-400"
            >
              <MessageCircle className="h-5 w-5" />
              Написать в WhatsApp
            </a>
            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-slate-900 shadow-md transition hover:bg-slate-100"
            >
              <Send className="h-5 w-5 text-sky-600" />
              Написать в Telegram
            </a>
          </div>
        </div>
      </section>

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
