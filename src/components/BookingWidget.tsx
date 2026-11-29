"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Users,
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  Loader2,
  Minus,
  Plus,
  MessageCircle,
} from "lucide-react";
import {
  TicketItem,
  convertAedToRub,
  formatRub,
  SITE_CONFIG,
} from "@/data/tickets";

interface BookingWidgetProps {
  ticket: TicketItem;
  minDate: string;
  defaultDate: string;
  aedRate: number;
}

export default function BookingWidget({
  ticket,
  minDate,
  defaultDate,
  aedRate,
}: BookingWidgetProps) {
  const [selectedTariffId, setSelectedTariffId] = useState(
    ticket.tariffs[0].id
  );
  const [date, setDate] = useState(defaultDate);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const [showCheckout, setShowCheckout] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [comment, setComment] = useState("");
  const [agreed, setAgreed] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedTariff =
    ticket.tariffs.find((t) => t.id === selectedTariffId) || ticket.tariffs[0];

  const adultPriceRub = convertAedToRub(selectedTariff.adultAed, aedRate);
  const childPriceRub =
    selectedTariff.childAed > 0
      ? convertAedToRub(selectedTariff.childAed, aedRate)
      : 0;

  const totalRub = adults * adultPriceRub + children * childPriceRub;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!agreed) {
      setErrorMsg("Подтвердите согласие с политикой конфиденциальности и офертой");
      return;
    }
    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticketTitle: ticket.title,
          tariffName: selectedTariff.name,
          date,
          adults,
          children,
          totalRub,
          customerName,
          customerPhone,
          customerEmail,
          comment,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Ошибка при отправке заявки");
      }

      setOrderSuccess(data.orderId);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Не удалось оформить заявку"
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (orderSuccess) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-slate-900">
          Заказ №{orderSuccess} принят!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          Мы уже получили вашу заявку на <strong>{ticket.title}</strong> ({date}
          ). В ближайшее время менеджер свяжется с вами в WhatsApp/Telegram (
          {customerPhone}), направит ссылку на оплату и пришлёт электронные
          билеты.
        </p>
        <div className="mt-5 flex flex-col gap-2">
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            Написать в WhatsApp для ускорения
          </a>
          <button
            onClick={() => {
              setOrderSuccess(null);
              setShowCheckout(false);
            }}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Оформить ещё один билет
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:p-6">
      <div className="flex items-baseline justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-medium text-slate-500">
            Итого за билеты
          </span>
          <div className="text-3xl font-extrabold text-slate-900">
            {formatRub(totalRub)}
          </div>
        </div>
        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
          Оплата в рублях
        </span>
      </div>

      <div className="mt-5">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
          1. Выберите тариф
        </label>
        <div className="mt-2.5 space-y-2">
          {ticket.tariffs.map((tariff) => {
            const active = tariff.id === selectedTariffId;
            return (
              <button
                key={tariff.id}
                type="button"
                onClick={() => setSelectedTariffId(tariff.id)}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-sky-600 bg-sky-50/70 ring-1 ring-sky-600"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    {tariff.name}
                  </span>
                  {tariff.badge && (
                    <span className="shrink-0 rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                      {tariff.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {tariff.description}
                </p>
                <div className="mt-2 text-xs font-semibold text-sky-700">
                  Взрослый: {formatRub(convertAedToRub(tariff.adultAed, aedRate))}
                  {tariff.childAed > 0 &&
                    ` • Детский: ${formatRub(convertAedToRub(tariff.childAed, aedRate))}`}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
          <Calendar className="h-3.5 w-3.5 text-sky-600" />
          2. Дата посещения
        </label>
        <input
          type="date"
          min={minDate}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
        />
      </div>

      <div className="mt-5">
        <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
          <Users className="h-3.5 w-3.5 text-sky-600" />
          3. Количество билетов
        </label>

        <div className="mt-2.5 space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5">
            <div>
              <div className="text-sm font-semibold text-slate-900">Взрослые</div>
              <div className="text-xs text-slate-500">
                {formatRub(adultPriceRub)} / чел.
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setAdults((v) => Math.max(1, v - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-5 text-center text-sm font-bold text-slate-900">
                {adults}
              </span>
              <button
                type="button"
                onClick={() => setAdults((v) => Math.min(20, v + 1))}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {selectedTariff.childAed > 0 && (
            <div className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5">
              <div>
                <div className="text-sm font-semibold text-slate-900">Дети</div>
                <div className="text-xs text-slate-500">
                  {formatRub(childPriceRub)} / чел.
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setChildren((v) => Math.max(0, v - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-5 text-center text-sm font-bold text-slate-900">
                  {children}
                </span>
                <button
                  type="button"
                  onClick={() => setChildren((v) => Math.min(20, v + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {!showCheckout ? (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setShowCheckout(true)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3.5 text-base font-bold text-white shadow-md shadow-sky-600/20 transition hover:bg-sky-700"
          >
            <CreditCard className="h-5 w-5" />
            Забронировать за {formatRub(totalRub)}
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-3 border-t border-slate-100 pt-5"
        >
          <h4 className="text-sm font-bold text-slate-900">
            Данные для отправки билетов
          </h4>

          <input
            type="text"
            required
            placeholder="Ваше имя и фамилия (на латинице для билета)"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
          />

          <input
            type="tel"
            required
            placeholder="Телефон (WhatsApp / Telegram)"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
          />

          <input
            type="email"
            required
            placeholder="Email для отправки PDF-ваучера"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
          />

          <input
            type="text"
            placeholder="Желаемое время или название отеля (необязательно)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
          />

          <label className="flex items-start gap-2 text-xs text-slate-500">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
            />
            <span>
              Согласен с{" "}
              <Link href="/offer" className="text-sky-600 underline">
                офертой
              </Link>{" "}
              и{" "}
              <Link href="/privacy" className="text-sky-600 underline">
                политикой конфиденциальности
              </Link>
            </span>
          </label>

          {errorMsg && (
            <p className="rounded-lg bg-red-50 p-2.5 text-xs font-medium text-red-600">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-emerald-700 disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Оформляем...
              </>
            ) : (
              <>Подтвердить заказ ({formatRub(totalRub)})</>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowCheckout(false)}
            className="w-full text-center text-xs font-medium text-slate-400 hover:text-slate-600"
          >
            Изменить параметры билета
          </button>
        </form>
      )}

      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
        <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
        <span>Официальные билеты • Поддержка на русском</span>
      </div>
    </div>
  );
}
