import { RegionCatalog } from "./excursion-types";

export const ABU_DHABI_REGION: RegionCatalog = {
  id: "abu-dhabi",
  shortName: "Абу-Даби",
  title: "Экскурсии из Абу-Даби",
  ageRule: "Взр. 12+ · Реб. 3+",
  pdfFileName: "excursions-abu-dhabi.pdf",
  excursions: [
    {
      id: "auh-abu-dhabi", title: "Экскурсия по Абу-Даби", category: "Обзорные",
      schedule: "С группой: Вторник, Пятница · после обеда до вечера",
      summary: "Лувр, Президентский дворец, дегустация кофе и фиников, набережная и мечеть шейха Зайда.",
      notes: ["Доп. билеты (индив.): 1 музей +$18, Мечеть +$4, Qasr Al Watan +$18/$9, обед +$25/$15."],
      tariffs: [
        { id: "auh-ad-grp", name: "С группой", adultUsd: 90, childUsd: 60 },
        { id: "auh-ad-i5", name: "Индивидуально с рус. гидом (5 ч, до 6 чел.)", adultUsd: 400, pricingType: "per_unit", unitLabel: "машина" },
        { id: "auh-ad-i8", name: "Индивидуально с рус. гидом (8 ч, до 6 чел.)", adultUsd: 550, pricingType: "per_unit", unitLabel: "машина" },
        { id: "auh-ad-t5", name: "Трансфер с англ. водителем (5 ч)", adultUsd: 170, pricingType: "per_unit", unitLabel: "машина" },
        { id: "auh-ad-t10", name: "Трансфер с англ. водителем (10 ч)", adultUsd: 250, pricingType: "per_unit", unitLabel: "машина" },
      ],
    },
    {
      id: "auh-modern-dubai", title: "Современный Дубай (выезд из Абу-Даби)", category: "Обзорные",
      schedule: "Групповая: Среда, Суббота · после обеда до ночи",
      summary: "Музей Будущего, Бурдж Аль Араб, Пальма, круиз с ужином в Дубай Марине, фонтаны и Дубай Молл.",
      notes: ["Доп. билеты (индив.): круиз +$25/$15, Аквариум +$50, House of Hype +$40, Burj Khalifa +$52/$41."],
      tariffs: [
        { id: "auh-md-grp", name: "С группой", adultUsd: 100, childUsd: 80 },
        { id: "auh-md-i8", name: "Индивидуально с рус. гидом (8 ч, до 6 чел.)", adultUsd: 550, pricingType: "per_unit", unitLabel: "машина" },
        { id: "auh-md-i10", name: "Индивидуально с рус. гидом (10 ч, до 6 чел.)", adultUsd: 650, pricingType: "per_unit", unitLabel: "машина" },
        { id: "auh-md-t10", name: "Трансфер с англ. водителем (10 ч)", adultUsd: 250, pricingType: "per_unit", unitLabel: "машина" },
      ],
    },
    {
      id: "auh-safari", title: "Сафари в пустыне, Багги и Индивидуальный ужин (Абу-Даби)", category: "Пустыня",
      schedule: "Каждый день (Вечернее / Утреннее / Багги 1 час)",
      summary: "Вечернее сафари с шоу и ужином, приватный ужин в пустыне (1–4 чел. $850), утреннее сафари ($330), багги ($350) и квадроциклы ($165).",
      notes: ["К сафари: квадроцикл 10 мин +$35, багги 10 мин +$100. Пик 25.12–10.01: +$10/чел."],
      tariffs: [
        { id: "auh-es-grp", name: "Вечернее сафари — с группой", adultUsd: 75, childUsd: 70 },
        { id: "auh-es-eco", name: "Вечернее эконом — индив. (до 6 чел.)", adultUsd: 275, pricingType: "per_unit", unitLabel: "машина" },
        { id: "auh-es-ind", name: "Вечернее стандарт — индив. (до 6 чел.)", adultUsd: 375, pricingType: "per_unit", unitLabel: "машина" },
        { id: "auh-priv-din", name: "Вечернее с индивидуальным ужином (1–4 чел.)", adultUsd: 850, pricingType: "per_unit", unitLabel: "1–4 чел." },
        { id: "auh-ms", name: "Утреннее сафари — индив. (до 6 чел.)", adultUsd: 330, pricingType: "per_unit", unitLabel: "машина" },
        { id: "auh-bg2", name: "Багги 2-местный (1 ч, без трансфера)", adultUsd: 350, pricingType: "per_unit", unitLabel: "багги" },
        { id: "auh-qv", name: "Квадроцикл (1 ч, без трансфера)", adultUsd: 165, pricingType: "per_unit", unitLabel: "квадроцикл" },
      ],
    },
    {
      id: "auh-sea-heli", title: "Яхты, круиз по островам, гидроцикл, рыбалка и вертолёт", category: "Море и воздух",
      schedule: "Каждый день (трансфер +$120 за машину, кроме рыбалки)",
      summary: "Аренда яхт 48–68 ft, катамаран с питанием и гидроциклом, 4-часовой круиз по островам, гидроцикл/джеткар, рыбалка и вертолёт.",
      tariffs: [
        { id: "auh-cr-grp", name: "Морской круиз по островам (группа, мин. 2 чел.)", adultUsd: 120, childUsd: 120 },
        { id: "auh-cr-ind", name: "Морской круиз по островам (индив., до 6 чел.)", adultUsd: 550, pricingType: "per_unit", unitLabel: "катер" },
        { id: "auh-y48", name: "Яхта 48 ft (до 12 чел.) — 1 ч (мин. 2 ч)", adultUsd: 200, pricingType: "per_unit", unitLabel: "час" },
        { id: "auh-y55", name: "Яхта 55 ft (до 15 чел.) — 1 ч (мин. 2 ч)", adultUsd: 275, pricingType: "per_unit", unitLabel: "час" },
        { id: "auh-y62", name: "Яхта 62 ft (до 20 чел.) — 1 ч (мин. 2 ч)", adultUsd: 300, pricingType: "per_unit", unitLabel: "час" },
        { id: "auh-cat5", name: "Катамаран 48 ft (14:00–19:00, питание + гидроцикл)", adultUsd: 2200, pricingType: "per_unit", unitLabel: "5 часов" },
        { id: "auh-js30", name: "Гидроцикл 30 мин / 60 мин ($85 / $165)", adultUsd: 85, pricingType: "per_unit", unitLabel: "30 мин" },
        { id: "auh-jc30", name: "Джеткар 30 мин / 60 мин ($185 / $335)", adultUsd: 185, pricingType: "per_unit", unitLabel: "30 мин" },
        { id: "auh-fish4", name: "Рыбалка с трансфером (4 ч, до 5 чел.)", adultUsd: 650, pricingType: "per_unit", unitLabel: "лодка" },
        { id: "auh-heli17", name: "Вертолёт над Абу-Даби (17 мин, группа)", adultUsd: 192, childUsd: 192 },
      ],
    },
  ],
  transfers: [
    { vehicle: "Minivan, до 6 чел.", service: "В обе стороны по Абу-Даби / с водителем", prices: "$120 по городу · $170/5ч · $250/10ч", extraHour: "+$25 / час", orderUsd: 120, orderLabel: "Minivan 6 чел. по Абу-Даби" },
    { vehicle: "Minivan, до 6 чел.", service: "С гидом за рулём", prices: "$400/5ч · $550/8ч · $650/10ч", extraHour: "+$50/ч · вод. +$100", orderUsd: 400, orderLabel: "Minivan 6 чел. с гидом (5 ч)" },
    { vehicle: "Minivan, до 8 чел.", service: "С гидом за рулём", prices: "$450/5ч · $600/8ч · $700/10ч", extraHour: "+$50/ч · вод. +$100", orderUsd: 450, orderLabel: "Minivan 8 чел. с гидом (5 ч)" },
    { vehicle: "Minivan, 9–11 чел.", service: "Трансфер / с водителем / с гидом", prices: "$170 тр. · $200/5ч · $300/10ч | Гид: $500/5ч · $750/10ч", extraHour: "+$25–50/ч", orderUsd: 170, orderLabel: "Minivan 9–11 чел." },
    { vehicle: "Chevrolet Camaro, 3 чел.", service: "С водителем / с гидом за рулём", prices: "Вод.: $400/8ч · $500/10ч | Гид: $550/$650", extraHour: "+$50 / час", orderUsd: 400, orderLabel: "Camaro по Абу-Даби (8 ч)" },
  ],
  transferNotes: [
    "Поездки в Дубай и за пределы Абу-Даби — от 8 часов. Русскоговорящий водитель +$100.",
    "Пиковые даты: с гидом +$100, трансферы +$50.",
  ],
  pickupTable: {
    title: "Время сбора из отелей Абу-Даби",
    note: "Сафари с группой: 14:30–15:00; индивидуальная машина: 15:00.",
    headers: ["Экскурсия", "Outskirts", "Corniche", "Downtown", "Maryah Island", "Saadiyat", "Yas"],
    rows: [
      { name: "Экскурсия по Абу-Даби", cells: ["12:30–13:00", "12:45–13:15", "13:00–13:30", "13:00–13:30", "13:30–14:00", "13:00–13:30"] },
      { name: "Современный Дубай", cells: ["13:00–13:30", "12:15–12:45", "12:30–13:00", "12:30–13:00", "13:00–13:30", "13:30–14:00"] },
    ],
  },
};
