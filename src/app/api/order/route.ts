import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      ticketTitle,
      tariffName,
      date,
      adults,
      children,
      totalRub,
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

    const messageText = [
      `🎟 <b>Новый заказ #${orderId} (TourDubai.ru)</b>`,
      ``,
      `<b>Парк:</b> ${ticketTitle}`,
      `<b>Тариф:</b> ${tariffName}`,
      `<b>Дата:</b> ${date}`,
      `<b>Билеты:</b> Взрослые: ${adults}, Дети: ${children}`,
      `<b>Сумма:</b> ${new Intl.NumberFormat("ru-RU").format(totalRub)} ₽`,
      ``,
      `👤 <b>Клиент:</b> ${customerName}`,
      `📞 <b>Телефон/Мессенджер:</b> ${customerPhone}`,
      `📧 <b>Email:</b> ${customerEmail}`,
      comment ? `💬 <b>Комментарий:</b> ${comment}` : "",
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
