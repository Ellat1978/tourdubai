import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      ticketTitle,
      tariffName,
      regionName,
      date,
      adults,
      children,
      units,
      totalRub,
      totalUsd,
      customerName,
      customerPhone,
      customerEmail,
      comment,
    } = body;

    if (!customerName || !customerPhone || !customerEmail || !ticketTitle) {
      return NextResponse.json(
        { ok: false, error: "Заполните все обязательные поля" },
        { status: 400 }
      );
    }

    const orderId = Math.floor(10000 + Math.random() * 90000).toString();
    const formattedRub = new Intl.NumberFormat("ru-RU").format(Number(totalRub) || 0);
    const qtyText =
      typeof units === "number" && units > 0
        ? `${units} (машина / ед.)`
        : `Взрослые: ${Number(adults) || 0}, Дети: ${Number(children) || 0}`;
    const priceText = `${formattedRub} ₽${totalUsd ? ` ($${Number(totalUsd)})` : ""}`;

    const tgText = [
      `🎟 <b>Новый заказ #${orderId} (TourDubai.ru / Shantours)</b>`,
      ``,
      regionName ? `<b>Выезд:</b> ${escapeHtml(regionName)}` : "",
      `<b>Услуга / Парк:</b> ${escapeHtml(ticketTitle)}`,
      `<b>Тариф:</b> ${escapeHtml(tariffName)}`,
      `<b>Дата:</b> ${escapeHtml(date)}`,
      `<b>Количество:</b> ${qtyText}`,
      `<b>Сумма:</b> ${priceText}`,
      ``,
      `👤 <b>Клиент:</b> ${escapeHtml(customerName)}`,
      `📞 <b>Телефон/WhatsApp:</b> ${escapeHtml(customerPhone)}`,
      `📧 <b>Email:</b> ${escapeHtml(customerEmail)}`,
      comment ? `💬 <b>Комментарий:</b> ${escapeHtml(comment)}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const emailHtml = `
      <div style="font-family:Arial,sans-serif;max-width:600px;line-height:1.5;color:#0f172a">
        <h2 style="margin:0 0 12px">🎟 Новый заказ #${orderId} — TourDubai.ru</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px">
          ${regionName ? `<tr><td style="padding:6px 0;color:#64748b">Выезд:</td><td><strong>${escapeHtml(regionName)}</strong></td></tr>` : ""}
          <tr><td style="padding:6px 0;color:#64748b">Услуга / Парк:</td><td><strong>${escapeHtml(ticketTitle)}</strong></td></tr>
          <tr><td style="padding:6px 0;color:#64748b">Тариф:</td><td>${escapeHtml(tariffName)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b">Дата:</td><td>${escapeHtml(date)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b">Количество:</td><td>${qtyText}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b">Сумма:</td><td><strong>${priceText}</strong></td></tr>
          <tr><td style="padding:6px 0;color:#64748b">Клиент:</td><td>${escapeHtml(customerName)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b">Телефон / WhatsApp:</td><td>${escapeHtml(customerPhone)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b">Email клиента:</td><td>${escapeHtml(customerEmail)}</td></tr>
          ${comment ? `<tr><td style="padding:6px 0;color:#64748b">Комментарий / Отель:</td><td>${escapeHtml(comment)}</td></tr>` : ""}
        </table>
      </div>
    `;

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    const resendKey = process.env.RESEND_API_KEY;
    const notifyEmail = process.env.ORDER_NOTIFY_EMAIL || SITE_CONFIG.email;
    const fromEmail = process.env.RESEND_FROM_EMAIL || "TourDubai.ru <onboarding@resend.dev>";

    const tasks: Promise<boolean>[] = [];

    if (botToken && chatId) {
      tasks.push(
        fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: chatId, text: tgText, parse_mode: "HTML" }),
        }).then(async (res) => {
          if (!res.ok) {
            console.error("Telegram API error:", await res.text());
            return false;
          }
          return true;
        })
      );
    }

    if (resendKey) {
      tasks.push(
        fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [notifyEmail],
            reply_to: String(customerEmail).trim(),
            subject: `Заказ #${orderId}: ${String(ticketTitle)} (${priceText})`,
            html: emailHtml,
          }),
        }).then(async (res) => {
          if (!res.ok) {
            console.error("Resend API error:", await res.text());
            return false;
          }
          return true;
        })
      );
    }

    if (tasks.length === 0) {
      console.log("=== НОВЫЙ ЗАКАЗ (ДЕМО-РЕЖИМ) ===");
      console.log(tgText);
    } else {
      const results = await Promise.allSettled(tasks);
      const anyDelivered = results.some(
        (r) => r.status === "fulfilled" && r.value === true
      );
      if (!anyDelivered) {
        console.error("All order notification channels failed:", results);
        return NextResponse.json(
          {
            ok: false,
            error:
              "Не удалось отправить заявку. Пожалуйста, напишите нам в WhatsApp или Telegram.",
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({ ok: true, orderId });
  } catch (err) {
    console.error("Order API error:", err);
    return NextResponse.json(
      { ok: false, error: "Внутренняя ошибка сервера" },
      { status: 500 }
    );
  }
}
