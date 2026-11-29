import { NextResponse } from "next/server";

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
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    const qtyLine =
      typeof units === "number" && units > 0
        ? `<b>Количество:</b> ${units} (машина / ед.)`
        : `<b>Билеты:</b> Взрослые: ${Number(adults) || 0}, Дети: ${Number(children) || 0}`;

    const priceLine = `<b>Сумма:</b> ${new Intl.NumberFormat("ru-RU").format(
      Number(totalRub) || 0
    )} ₽${totalUsd ? ` ($${Number(totalUsd)})` : ""}`;

    const messageText = [
      `🎟 <b>Новый заказ #${orderId} (TourDubai.ru / Shantours)</b>`,
      ``,
      regionName ? `<b>Выезд:</b> ${escapeHtml(regionName)}` : "",
      `<b>Услуга / Парк:</b> ${escapeHtml(ticketTitle)}`,
      `<b>Тариф:</b> ${escapeHtml(tariffName)}`,
      `<b>Дата:</b> ${escapeHtml(date)}`,
      qtyLine,
      priceLine,
      ``,
      `👤 <b>Клиент:</b> ${escapeHtml(customerName)}`,
      `📞 <b>Телефон/WhatsApp:</b> ${escapeHtml(customerPhone)}`,
      `📧 <b>Email:</b> ${escapeHtml(customerEmail)}`,
      comment ? `💬 <b>Комментарий:</b> ${escapeHtml(comment)}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    if (botToken && chatId) {
      const tgRes = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: messageText,
            parse_mode: "HTML",
          }),
        }
      );

      if (!tgRes.ok) {
        console.error("Telegram API error:", await tgRes.text());
      }
    } else {
      console.log("=== НОВЫЙ ЗАКАЗ (ДЕМО-РЕЖИМ) ===");
      console.log(messageText);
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
