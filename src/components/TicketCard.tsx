import Link from "next/link";
import { MapPin, Star, Clock, ChevronRight } from "lucide-react";
import { TicketItem, getMinAdultPriceRub, formatRub } from "@/data/tickets";
import TicketImage from "./TicketImage";

export default function TicketCard({
  ticket,
  aedRate,
}: {
  ticket: TicketItem;
  aedRate?: number;
}) {
  const minPrice = getMinAdultPriceRub(ticket, aedRate);

  return (
    <Link
      href={`/tickets/${ticket.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <TicketImage
          src={ticket.image}
          alt={ticket.title}
          gradientFallback={ticket.gradientFallback}
          className="h-full w-full transition duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-lg bg-slate-900/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
            {ticket.emirate}
          </span>
          <span className="rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow-sm backdrop-blur-sm">
            {ticket.category}
          </span>
          {ticket.badge && (
            <span className="rounded-lg bg-amber-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              {ticket.badge}
            </span>
          )}
        </div>

        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg bg-slate-900/75 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>{ticket.rating}</span>
          <span className="text-slate-300">({ticket.reviewsCount})</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-slate-900 transition group-hover:text-sky-600">
          {ticket.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">
          {ticket.subtitle}
        </p>

        <div className="mt-4 mb-5 space-y-1.5 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-600" />
            <span className="truncate">{ticket.location}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 shrink-0 text-sky-600" />
            <span>{ticket.duration}</span>
          </div>
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-slate-100 pt-4">
          <div>
            <span className="block text-[11px] font-medium text-slate-400">
              Взрослый билет от
            </span>
            <span className="text-xl font-extrabold text-slate-900">
              {formatRub(minPrice)}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-xl bg-sky-50 px-3.5 py-2 text-sm font-semibold text-sky-700 transition group-hover:bg-sky-600 group-hover:text-white">
            Выбрать
            <ChevronRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
