"use client";

import { useState, useMemo } from "react";
import { MapPin, Clock, Car, FileDown, Calendar, Info } from "lucide-react";
import {
  EXCURSION_REGIONS,
  EXCURSION_CATEGORIES,
  DepartureRegionId,
  ExcursionCategory,
  ExcursionTariff,
} from "@/data/excursions";
import { convertUsdToRub, formatRub } from "@/data/tickets";
import ExcursionOrderModal from "./ExcursionOrderModal";

interface ExcursionsSectionProps {
  usdRate: number;
  regionId: DepartureRegionId;
  onRegionChange: (id: DepartureRegionId) => void;
}

export default function ExcursionsSection({
  usdRate,
  regionId,
  onRegionChange,
}: ExcursionsSectionProps) {
  const [categoryState, setCategoryState] = useState<{
    regionId: DepartureRegionId;
    category: ExcursionCategory;
  }>({ regionId, category: "Все" });
  const [modalData, setModalData] = useState<{ title: string; tariffs: ExcursionTariff[] } | null>(null);

  const category: ExcursionCategory =
    categoryState.regionId === regionId ? categoryState.category : "Все";

  function handleSelectCategory(nextCategory: ExcursionCategory) {
    setCategoryState({ regionId, category: nextCategory });
  }

  const region = EXCURSION_REGIONS.find((r) => r.id === regionId) || EXCURSION_REGIONS[0];

  const filtered = useMemo(() => {
    return region.excursions.filter((ex) => category === "Все" || ex.category === category);
  }, [region, category]);

  return (
    <section id="excursions" className="border-t border-slate-200 bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600">С трансфером от вашего отеля</span>
            <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">Экскурсии, сафари, яхты и трансферы</h2>
            <p className="mt-1 text-sm text-slate-600">Выберите эмират вашего отеля, чтобы увидеть точные цены и время сбора.</p>
          </div>
          <a href={`/catalogs/${region.pdfFileName}`} target="_blank" rel="noopener noreferrer" download
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700">
            <FileDown className="h-4 w-4 text-sky-600" /> Скачать PDF ({region.shortName})
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {EXCURSION_REGIONS.map((r) => (
            <button key={r.id} type="button" onClick={() => onRegionChange(r.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold transition ${regionId === r.id ? "bg-slate-900 text-white shadow-md" : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"}`}>
              <MapPin className="h-4 w-4" />{r.shortName}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-100 bg-sky-50/70 px-4 py-3 text-xs text-slate-700">
          <div><strong className="text-slate-900">{region.title}</strong> • {region.ageRule}</div>
          {region.importantNotes?.map((note, idx) => <div key={idx} className="text-slate-600">{note}</div>)}
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
          {EXCURSION_CATEGORIES.map((cat) => (
            <button key={cat} type="button" onClick={() => handleSelectCategory(cat)}
              className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${category === cat ? "bg-sky-600 text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-sky-300"}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((ex) => (
            <div key={ex.id} className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/40 p-5 shadow-xs">
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-lg bg-sky-100 px-2.5 py-1 text-[11px] font-bold text-sky-800">{ex.category}</span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500"><Calendar className="h-3.5 w-3.5 text-sky-600" /> {ex.schedule}</span>
              </div>
              <h3 className="mt-3 text-lg font-extrabold text-slate-900">{ex.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{ex.summary}</p>
              <div className="mt-4 space-y-2 border-t border-slate-200/80 pt-3">
                {ex.tariffs.map((t) => (
                  <div key={t.id} className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <span className="font-medium text-slate-700">{t.name}</span>
                    <span className="shrink-0 font-bold text-slate-900">
                      {formatRub(convertUsdToRub(t.adultUsd, usdRate))}
                      {t.childUsd ? ` / ${formatRub(convertUsdToRub(t.childUsd, usdRate))}` : ""}
                      <span className="ml-1 text-[11px] font-normal text-slate-400">(${t.adultUsd}{t.childUsd ? `/$${t.childUsd}` : ""})</span>
                    </span>
                  </div>
                ))}
              </div>
              {ex.notes && ex.notes.length > 0 && (
                <div className="mt-3 space-y-1 rounded-xl bg-amber-50/70 p-2.5 text-[11px] text-amber-900">
                  {ex.notes.map((n, i) => <div key={i} className="flex gap-1.5"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /><span>{n}</span></div>)}
                </div>
              )}
              <button type="button" onClick={() => setModalData({ title: ex.title, tariffs: ex.tariffs })}
                className="mt-4 w-full rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-sky-700">
                Забронировать / Уточнить
              </button>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2"><Car className="h-5 w-5 text-sky-600" /><h3 className="text-lg font-extrabold text-slate-900">Индивидуальные трансферы и авто с гидом ({region.shortName})</h3></div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 text-slate-500">
                <tr><th className="py-2.5 pr-4">Машина</th><th className="py-2.5 pr-4">Услуга</th><th className="py-2.5 pr-4">Стоимость (USD)</th><th className="py-2.5 pr-4">Доп. час</th><th className="py-2.5 text-right">Заказ</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {region.transfers.map((tr, i) => (
                  <tr key={i}>
                    <td className="py-3 pr-4 font-bold text-slate-900">{tr.vehicle}</td>
                    <td className="py-3 pr-4 text-slate-700">{tr.service}</td>
                    <td className="py-3 pr-4 font-semibold text-slate-900">{tr.prices}</td>
                    <td className="py-3 pr-4 text-slate-500">{tr.extraHour || "—"}</td>
                    <td className="py-3 text-right">
                      <button type="button" onClick={() => setModalData({ title: tr.orderLabel, tariffs: [{ id: `tr-${i}`, name: tr.service, adultUsd: tr.orderUsd, pricingType: "per_unit", unitLabel: "заказ" }] })}
                        className="rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-600 hover:text-white">
                        от {formatRub(convertUsdToRub(tr.orderUsd, usdRate))}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 space-y-1 text-xs text-slate-500">{region.transferNotes.map((n, i) => <p key={i}>• {n}</p>)}</div>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          <div className="flex items-center gap-2"><Clock className="h-5 w-5 text-sky-600" /><h3 className="text-lg font-extrabold text-slate-900">{region.pickupTable.title}</h3></div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="border-b border-slate-200 text-slate-500">
                <tr>{region.pickupTable.headers.map((h) => <th key={h} className="py-2 pr-3 font-bold">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70">
                {region.pickupTable.rows.map((row, idx) => (
                  <tr key={idx}><td className="py-2.5 pr-3 font-bold text-slate-900">{row.name}</td>{row.cells.map((c, j) => <td key={j} className="py-2.5 pr-3 text-slate-600">{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          {region.pickupTable.note && <p className="mt-3 text-xs text-slate-500">{region.pickupTable.note}</p>}
          {region.pickupTable.fujairahHotels && (
            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-200 pt-4 md:grid-cols-3">
              {region.pickupTable.fujairahHotels.map((z) => (
                <div key={z.zone}><h4 className="text-xs font-bold uppercase text-slate-800">{z.zone}</h4><p className="mt-1 text-[11px] leading-relaxed text-slate-600">{z.hotels.join(" • ")}</p></div>
              ))}
            </div>
          )}
        </div>
      </div>

      {modalData && (
        <ExcursionOrderModal
          key={`${region.id}-${modalData.title}`}
          isOpen
          onClose={() => setModalData(null)}
          regionName={region.shortName}
          title={modalData.title}
          tariffs={modalData.tariffs}
          usdRate={usdRate}
        />
      )}
    </section>
  );
}
