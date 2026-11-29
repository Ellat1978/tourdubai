import { RegionCatalog } from "./excursion-types";

export const FUJAIRAH_REGION: RegionCatalog = {
  id: "fujairah",
  shortName: "Фуджейра",
  title: "Экскурсии из Фуджейры",
  ageRule: "Взр. 12+ · Реб. 3+",
  pdfFileName: "excursions-fujairah.pdf",
  excursions: [
    {
      id: "fjr-modern-dubai", title: "Современный Дубай (из Фуджейры)", category: "Обзорные",
      schedule: "С группой: Пн, Ср, Сб · после обеда до ночи",
      summary: "Музей Будущего, Бурдж Аль Араб, Пальма и монорельс, круиз с ужином в Марине, фонтаны и Дубай Молл.",
      tariffs: [
        { id: "fjr-md-grp", name: "С группой", adultUsd: 80, childUsd: 50 },
        { id: "fjr-md-ind", name: "Индивидуально (машина 10 ч + рус. гид в Дубае)", adultUsd: 600, pricingType: "per_unit", unitLabel: "машина" },
        { id: "fjr-md-tr", name: "Индивид. трансфер с англ. водителем (12 ч)", adultUsd: 220, pricingType: "per_unit", unitLabel: "машина" },
      ],
    },
    {
      id: "fjr-abu-dhabi", title: "Экскурсия в Абу-Даби (из Фуджейры)", category: "Обзорные",
      schedule: "С группой: Вторник, Воскресенье · целый день",
      summary: "Лувр (Вт) или Президентский дворец (Вс), кофе и финики, набережная, обед и мечеть шейха Зайда.",
      tariffs: [
        { id: "fjr-ad-full", name: "С группой + Лувр (Вт) или Дворец (Вс)", adultUsd: 110, childUsd: 90 },
        { id: "fjr-ad-base", name: "С группой, базовый пакет с обедом", adultUsd: 90, childUsd: 70 },
        { id: "fjr-ad-ind", name: "Индивидуально с рус. гидом (12 ч, до 6 чел.)", adultUsd: 750, pricingType: "per_unit", unitLabel: "машина" },
        { id: "fjr-ad-tr", name: "Трансфер с англ. водителем (12 ч)", adultUsd: 300, pricingType: "per_unit", unitLabel: "машина" },
      ],
    },
    {
      id: "fjr-local-oman", title: "Экскурсия по Фуджейре / Оман — Мусандам", category: "Обзорные",
      schedule: "Фуджейра: каждый день · Оман: Пн, Ср, Пт",
      summary: "Мечеть Аль-Бидия, Форт Фуджейры, Музей раскопок, этнодеревня, мечеть шейха Зайда; либо 5-ч круиз по фьордам Омана.",
      tariffs: [
        { id: "fjr-city", name: "Экскурсия по Фуджейре (5 ч, до 6 чел.)", adultUsd: 350, pricingType: "per_unit", unitLabel: "машина" },
        { id: "fjr-om-grp", name: "Оман — Мусандам (с группой)", adultUsd: 75, childUsd: 60 },
        { id: "fjr-om-dv", name: "Оман — Мусандам + погружение с аквалангом", adultUsd: 145, childUsd: 60 },
        { id: "fjr-om-ind", name: "Оман — индив. трансфер + лодка (до 6 чел.)", adultUsd: 600, pricingType: "per_unit", unitLabel: "до 6 чел." },
      ],
    },
    {
      id: "fjr-parks", title: "Miracle Garden + Global Village и Дубай Сафари Парк", category: "Парки с трансфером",
      schedule: "Miracle + GV: Пн, Ср, Сб · Сафари Парк: Вт, Чт",
      summary: "Входные билеты + групповой трансфер из отелей Фуджейры туда и обратно.",
      tariffs: [
        { id: "fjr-mg-gv", name: "Miracle Garden + Global Village", adultUsd: 85, childUsd: 65 },
        { id: "fjr-dsp", name: "Дубай Сафари Парк (стандарт)", adultUsd: 50, childUsd: 35 },
        { id: "fjr-dspe", name: "Дубай Сафари Парк + Explorer Safari", adultUsd: 80, childUsd: 70 },
      ],
    },
    {
      id: "fjr-safari", title: "Сафари на джипах и Экстрим сафари (из Фуджейры)", category: "Пустыня",
      schedule: "Каждый день",
      summary: "Джипы в пустыне, Мега сафари (+30 мин багги/квадроцикл) и Экстрим сафари 60 мин. Пик 25.12–10.01: +$5/чел.",
      tariffs: [
        { id: "fjr-saf", name: "Сафари на джипах (группа)", adultUsd: 55, childUsd: 50 },
        { id: "fjr-msaf", name: "Мега сафари (группа)", adultUsd: 110, childUsd: 110 },
        { id: "fjr-sc", name: "Сафари индивидуальная машина (до 6 чел.)", adultUsd: 330, pricingType: "per_unit", unitLabel: "машина" },
        { id: "fjr-q1", name: "Экстрим: Квадроцикл 1-местный (60 мин)", adultUsd: 90, pricingType: "per_unit", unitLabel: "квадроцикл" },
        { id: "fjr-b2", name: "Экстрим: Багги 2-местное (Polaris 1000cc)", adultUsd: 150, pricingType: "per_unit", unitLabel: "багги" },
        { id: "fjr-b4", name: "Экстрим: Багги 4-местное (Polaris 1000cc)", adultUsd: 230, pricingType: "per_unit", unitLabel: "багги" },
      ],
    },
    {
      id: "fjr-sea", title: "Дайвинг, круиз на яхте и рыбалка (Фуджейра / РАК)", category: "Море и воздух",
      schedule: "Каждый день (дайвинг: по запросу с утра, от 10 лет)",
      summary: "Дайвинг в Индийском океане, яхта 40 ft ($300/ч, мин. 2 ч) и рыбалка. Индивид. трансфер по Фуджейре +$120.",
      tariffs: [
        { id: "fjr-dv-g", name: "Погружение с аквалангом в Фуджейре (группа)", adultUsd: 225, childUsd: 225 },
        { id: "fjr-dv-i", name: "Погружение с аквалангом (индив. лодка до 4 чел.)", adultUsd: 900, pricingType: "per_unit", unitLabel: "лодка" },
        { id: "fjr-y", name: "Круиз на яхте 40 ft в Фуджейре (1 ч, мин. 2 ч)", adultUsd: 300, pricingType: "per_unit", unitLabel: "час" },
        { id: "fjr-f31", name: "Рыбалка в Фуджейре (катер 31 ft, 5 ч, до 4 чел.)", adultUsd: 925, pricingType: "per_unit", unitLabel: "катер" },
        { id: "fjr-f39", name: "Рыбалка в Фуджейре (катер 39 ft, 5 ч, до 6 чел.)", adultUsd: 1040, pricingType: "per_unit", unitLabel: "катер" },
        { id: "fjr-f40", name: "Рыбалка в Фуджейре (яхта 40 ft, 5 ч, до 6 чел.)", adultUsd: 1700, pricingType: "per_unit", unitLabel: "яхта" },
        { id: "fjr-frak4", name: "Рыбалка в РАК с трансфером (4 ч / 5 ч: $700 / $800)", adultUsd: 700, pricingType: "per_unit", unitLabel: "лодка" },
      ],
    },
  ],
  transfers: [
    { vehicle: "Трансфер в Дубай Молл", service: "Групповой (Пн, Ср, Сб, 5 ч в Дубай Молле)", prices: "взр. $50 / реб. $30", orderUsd: 50, orderLabel: "Трансфер в Дубай Молл из Фуджейры" },
    { vehicle: "С водителем, до 6 чел.", service: "Дубай (12 часов)", prices: "$220 / 12 часов", extraHour: "+$25 / час", orderUsd: 220, orderLabel: "Авто 6 чел. в Дубай из Фуджейры" },
    { vehicle: "С водителем, до 6 чел.", service: "Абу-Даби (12 часов)", prices: "$300 / 12 часов", extraHour: "+$25 / час", orderUsd: 300, orderLabel: "Авто 6 чел. в Абу-Даби из Фуджейры" },
  ],
  transferNotes: ["Русскоговорящий водитель +$100. Пиковые даты: с гидом +$100, трансферы +$50."],
  pickupTable: {
    title: "Время сборов из отелей Фуджейры",
    headers: ["Район", "Сафари", "Мусандам — Оман", "Дубай, Miracle + GV", "Абу-Даби, Safari Park"],
    rows: [
      { name: "Городские отели в Фуджейре", cells: ["13:00–13:30", "09:30–10:00", "13:30–14:00", "08:30–09:00"] },
      { name: "Район Al Aqah", cells: ["14:00–14:30", "10:30–11:00", "12:30–13:00", "07:30–08:00"] },
      { name: "Район Dibba", cells: ["14:00–14:30", "10:30–11:00", "12:45–13:15", "07:30–08:00"] },
    ],
    fujairahHotels: [
      { zone: "Городские отели", hotels: ["Al Bahar Hotel & Resort", "Al Diar Siji", "Adagio Fujairah", "California Suites", "City Plaza", "City Tower", "Clifton International", "Concorde Fujairah", "DoubleTree by Hilton", "Emirates Springs", "Fortis Hotel", "Fortune Royal", "Fujairah Hotel & Resort", "Hotel Ibis", "Kingfisher Lodge", "Millennium Fujairah", "Nour Arjaan by Rotana", "Novotel Fujairah", "Oceanic Khorfakkan", "Palace Beach Resort", "Royal M Fujairah", "The Uptown", "TIME Moonstone", "V Hotel Fujairah"] },
      { zone: "Район Al Aqah", hotels: ["Address Fujairah", "Fairmont Fujairah", "Fujairah Rotana", "Iberotel Miramar", "InterContinental Fujairah", "Le Meridien Al Aqah", "Miraj Hotel", "Mirage Bab Al Bahr", "Royal M Al Aqah", "Sandy Beach Hotel"] },
      { zone: "Район Dibba", hotels: ["Dibba Mountain Park Resort", "Holiday Beach Motel", "Radisson Blu Resort", "Royal Beach Hotel & Resort"] },
    ],
  },
};
