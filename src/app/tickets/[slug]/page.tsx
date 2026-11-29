import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Star,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Navigation,
} from "lucide-react";
import {
  getTicketBySlug,
  getMinAdultPriceRub,
  convertAedToRub,
  formatRub,
  TICKETS,
} from "@/data/tickets";
import { getLiveAedRate } from "@/lib/currency";
import { SITE_URL } from "@/lib/site";
import BookingWidget from "@/components/BookingWidget";
import TicketImage from "@/components/TicketImage";

export const revalidate = 3600;

export async function generateStaticParams() {
  return TICKETS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ticket = getTicketBySlug(slug);
  if (!ticket) return { title: "Билет не найден" };

  const rateInfo = await getLiveAedRate();
  const minPrice = getMinAdultPriceRub(ticket, rateInfo.effectiveRate);

  const title = `${ticket.title} — билеты от ${formatRub(minPrice)} в рублях`;
  const description = `${ticket.subtitle}. Официальные электронные билеты в рублях с оплатой картами РФ и по СБП.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/tickets/${ticket.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/tickets/${ticket.slug}`,
      type: "website",
      images: [
        {
          url: ticket.image,
          width: 1600,
          height: 1000,
          alt: ticket.title,
        },
      ],
    },
  };
}

export default async function TicketPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ticket = getTicketBySlug(slug);

  if (!ticket) {
    notFound();
  }

  const rateInfo = await getLiveAedRate();
  const prices = ticket.tariffs.map((t) =>
    convertAedToRub(t.adultAed, rateInfo.effectiveRate)
  );
  const lowPrice = Math.min(...prices);
  const highPrice = Math.max(...prices);

  const now = new Date();
  const minDate = now.toISOString().split("T")[0];
  const defaultDate = new Date(now.getTime() + 86400000)
    .toISOString()
    .split("T")[0];

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: ticket.title,
    description: ticket.subtitle,
    image: `${SITE_URL}${ticket.image}`,
    category: ticket.category,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "RUB",
      lowPrice,
      highPrice,
      offerCount: ticket.tariffs.length,
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/tickets/${ticket.slug}`,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: ticket.rating,
      reviewCount: ticket.reviewsCount,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Главная",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: ticket.title,
        item: `${SITE_URL}/tickets/${ticket.slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mb-6 flex items-center gap-2 text-sm text-slate-500">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-medium text-sky-600 hover:text-sky-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Все билеты
        </Link>
        <span>/</span>
        <span>{ticket.category}</span>
        <span>/</span>
        <span className="truncate font-medium text-slate-800">
          {ticket.title}
        </span>
      </div>

      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-sky-100 px-2.5 py-1 text-xs font-bold text-sky-800">
            {ticket.category}
          </span>
          {ticket.badge && (
            <span className="rounded-lg bg-amber-500 px-2.5 py-1 text-xs font-bold text-white">
              {ticket.badge}
            </span>
          )}
          <span className="ml-1 inline-flex items-center gap-1 text-sm font-semibold text-slate-700">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {ticket.rating} ({ticket.reviewsCount} отзывов)
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {ticket.title}
        </h1>
        <p className="mt-2 text-base text-slate-600 sm:text-lg">
          {ticket.subtitle}
        </p>

        <div className="mt-4 flex flex-wrap gap-5 text-sm text-slate-600">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-sky-600" />
            <span>{ticket.location}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-sky-600" />
            <span>Длительность: {ticket.duration}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7 xl:col-span-8">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
            <TicketImage
              src={ticket.image}
              alt={ticket.title}
              gradientFallback={ticket.gradientFallback}
              className="h-full w-full"
            />
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">О посещении</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              {ticket.description.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-6">
              <h3 className="text-base font-bold text-slate-900">
                Что включено
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                {ticket.included.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-bold text-slate-900">
                Оплачивается отдельно
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                {ticket.notIncluded.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <AlertCircle className="h-5 w-5 text-amber-600" />
              Важная информация и правила
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {ticket.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <Navigation className="h-5 w-5 text-sky-600" />
              Как добраться
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              {ticket.howToGet}
            </p>
          </section>

          {ticket.faq.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-slate-900">
                Вопросы по билету
              </h2>
              <div className="mt-4 space-y-4">
                {ticket.faq.map((item, idx) => (
                  <div
                    key={idx}
                    className="border-b border-slate-100 pb-4 last:border-none last:pb-0"
                  >
                    <h3 className="text-sm font-bold text-slate-900">
                      {item.q}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="lg:col-span-5 xl:col-span-4">
          <div className="sticky top-24">
            <BookingWidget
              ticket={ticket}
              minDate={minDate}
              defaultDate={defaultDate}
              aedRate={rateInfo.effectiveRate}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
