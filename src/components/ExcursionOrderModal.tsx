"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, CheckCircle2, Loader2, Minus, Plus, MessageCircle } from "lucide-react";
import { ExcursionTariff } from "@/data/excursions";
import { convertUsdToRub, formatRub, SITE_CONFIG } from "@/data/tickets";

interface ExcursionOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  regionName: string;
  title: string;
  tariffs: ExcursionTariff[];
  usdRate: number;
}

export default function ExcursionOrderModal({
  isOpen, onClose, regionName, title, tariffs, usdRate,
}: ExcursionOrderModalProps) {
  const [tariffId, setTariffId] = useState(tariffs[0]?.id || "");
  const [date, setDate] = useState(() => new Date(Date.now() + 86400000).toISOString().split("T")[0]);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [units, setUnits] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || tariffs.length === 0) return null;

  const selected = tariffs.find((t) => t.id === tariffId) || tariffs[0];
  const isUnit = selected.pricingType === "per_unit";
  const effectiveChildren = selected.childUsd ? children : 0;
  const adultRub = convertUsdToRub(selected.adultUsd, usdRate);
  const childRub = selected.childUsd ? convertUsdToRub(selected.childUsd, usdRate) : 0;
  const totalUsd = isUnit
    ? units * selected.adultUsd
    : adults * selected.adultUsd + effectiveChildren * (selected.childUsd || 0);
  const totalRub = isUnit ? units * adultRub : adults * adultRub + effectiveChildren * childRub;
  const minDate = new Date().toISOString().split("T")[0];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!agreed) {
      setError("Подтвердите согласие с политикой конфиденциальности и офертой");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          regionName, ticketTitle: title, tariffName: selected.name, date,
          adults: isUnit ? 0 : adults, children: isUnit ? 0 : effectiveChildren, units: isUnit ? units : undefined,
          totalRub, totalUsd, customerName: name, customerPhone: phone, customerEmail: email, comment,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Ошибка отправки");
      setOrderId(data.orderId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка отправки заявки");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <button type="button" onClick={onClose} aria-label="Закрыть окно" className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><X className="h-5 w-5" /></button>
        {orderId ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
            <h3 className="mt-3 text-xl font-bold text-slate-900">Заказ №{orderId} принят!</h3>
            <p className="mt-2 text-sm text-slate-600">Менеджер свяжется с вами в WhatsApp/Telegram ({phone}) для подтверждения времени сбора из отеля и оплаты в рублях.</p>
            <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700">
              <MessageCircle className="h-4 w-4" /> Написать в WhatsApp
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600">{regionName}</span>
              <h3 className="mt-1 pr-6 text-lg font-extrabold text-slate-900">{title}</h3>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500">Тариф</label>
              <select value={selected.id} onChange={(e) => setTariffId(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-900">
                {tariffs.map((t) => (
                  <option key={t.id} value={t.id}>{t.name} — {formatRub(convertUsdToRub(t.adultUsd, usdRate))} (${t.adultUsd})</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-500">Дата</label>
                <input type="date" min={minDate} value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              </div>
              {isUnit ? (
                <div>
                  <label className="block text-xs font-bold text-slate-500">Кол-во ({selected.unitLabel || "ед."})</label>
                  <div className="mt-1 flex items-center justify-between rounded-xl border border-slate-200 px-3 py-1.5">
                    <button type="button" onClick={() => setUnits((v) => Math.max(1, v - 1))} className="p-1"><Minus className="h-4 w-4" /></button>
                    <span className="text-sm font-bold">{units}</span>
                    <button type="button" onClick={() => setUnits((v) => Math.min(10, v + 1))} className="p-1"><Plus className="h-4 w-4" /></button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-slate-500">Взр.</label>
                    <div className="mt-1 flex items-center justify-between rounded-xl border border-slate-200 px-2 py-1.5">
                      <button type="button" onClick={() => setAdults((v) => Math.max(1, v - 1))}><Minus className="h-3.5 w-3.5" /></button>
                      <span className="text-sm font-bold">{adults}</span>
                      <button type="button" onClick={() => setAdults((v) => Math.min(20, v + 1))}><Plus className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                  {selected.childUsd ? (
                    <div className="flex-1">
                      <label className="block text-xs font-bold text-slate-500">Дети</label>
                      <div className="mt-1 flex items-center justify-between rounded-xl border border-slate-200 px-2 py-1.5">
                        <button type="button" onClick={() => setChildren((v) => Math.max(0, v - 1))}><Minus className="h-3.5 w-3.5" /></button>
                        <span className="text-sm font-bold">{children}</span>
                        <button type="button" onClick={() => setChildren((v) => Math.min(20, v + 1))}><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
            <div className="space-y-2.5 border-t border-slate-100 pt-3">
              <input type="text" required placeholder="Ваше имя" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
              <input type="tel" required placeholder="Телефон (WhatsApp / Telegram)" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
              <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
              <input type="text" placeholder="Название отеля и пожелания" value={comment} onChange={(e) => setComment(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
              <label className="flex items-start gap-2 pt-1 text-xs text-slate-500">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 rounded border-slate-300 text-sky-600" />
                <span>
                  Согласен с{" "}
                  <Link href="/offer" onClick={onClose} className="text-sky-600 underline">офертой</Link>{" "}
                  и{" "}
                  <Link href="/privacy" onClick={onClose} className="text-sky-600 underline">политикой конфиденциальности</Link>
                </span>
              </label>
            </div>
            {error && <p className="rounded-lg bg-red-50 p-2 text-xs text-red-600">{error}</p>}
            <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3.5 text-sm font-bold text-white hover:bg-sky-700 disabled:opacity-60">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Забронировать за {formatRub(totalRub)} (${totalUsd})
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
