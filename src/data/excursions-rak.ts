import { RegionCatalog } from "./excursion-types";

export const RAK_REGION: RegionCatalog = {
  id: "rak",
  shortName: "Рас-Аль-Хайма, Умм-Аль-Кувейн",
  title: "Экскурсии из Рас-Аль-Хаймы и Умм-Аль-Кувейна",
  ageRule: "Взр. 12+ · Реб. 3+ (экскурсия по РАК и воздушный шар: реб. 5–11 лет)",
  pdfFileName: "excursions-ras-al-khaimah.pdf",
  excursions: [
    {
      id: "rak-modern-dubai", title: "Современный Дубай (из РАК / УАК)", category: "Обзорные",
      schedule: "С группой: Пн, Ср, Сб · после обеда до ночи",
      summary: "Музей Будущего, Бурдж Аль Араб, Пальма и монорельс, круиз с ужином по Марине, фонтаны и Дубай Молл.",
      tariffs: [
        { id: "rak-md-grp", name: "С группой", adultUsd: 80, childUsd: 50 },
        { id: "rak-md-ind", name: "Индивидуально с рус. гидом (8 ч)", adultUsd: 500, pricingType: "per_unit", unitLabel: "машина" },
        { id: "rak-md-tr", name: "Трансфер с англ. водителем (12 ч)", adultUsd: 200, pricingType: "per_unit", unitLabel: "машина" },
      ],
    },
    {
      id: "rak-abu-dhabi", title: "Экскурсия в Абу-Даби (из РАК / УАК)", category: "Обзорные",
      schedule: "С группой: Вторник, Воскресенье · целый день",
      summary: "Лувр (Вт) или Президентский дворец (Вс), кофе и финики, набережная, обед и мечеть шейха Зайда.",
      tariffs: [
        { id: "rak-ad-full", name: "С группой + Лувр (Вт) или Дворец (Вс)", adultUsd: 100, childUsd: 80 },
        { id: "rak-ad-base", name: "С группой, базовый пакет с обедом", adultUsd: 80, childUsd: 60 },
        { id: "rak-ad-ind", name: "Индивидуально с рус. гидом (10 ч)", adultUsd: 650, pricingType: "per_unit", unitLabel: "машина" },
        { id: "rak-ad-tr", name: "Трансфер с англ. водителем (12 ч)", adultUsd: 300, pricingType: "per_unit", unitLabel: "машина" },
      ],
    },
    {
      id: "rak-night-two", title: "Ночной Дубай / Две жемчужины / 5 эмиратов / Оман", category: "Обзорные",
      schedule: "Ночной Дубай: Вт, Вс · Жемчужины и 5 эмиратов: Ср, Сб · Оман: Пн, Ср, Пт",
      summary: "Весь спектр выездных программ с побережья Рас-Аль-Хаймы и Умм-Аль-Кувейна.",
      tariffs: [
        { id: "rak-nd-up", name: "Ночной Дубай с ужином (верхняя палуба)", adultUsd: 110, childUsd: 90 },
        { id: "rak-nd-lw", name: "Ночной Дубай с ужином (нижняя палуба)", adultUsd: 105, childUsd: 85 },
        { id: "rak-tp", name: "Две жемчужины Востока (Абу-Даби + Дубай)", adultUsd: 145, childUsd: 125 },
        { id: "rak-io", name: "Индийский океан через 5 эмиратов (группа)", adultUsd: 80, childUsd: 60 },
        { id: "rak-om", name: "Оман — Мусандам (круиз с обедом)", adultUsd: 75, childUsd: 60 },
        { id: "rak-om-dv", name: "Оман — Мусандам + погружение с аквалангом", adultUsd: 145, childUsd: 60 },
      ],
    },
    {
      id: "rak-local", title: "Экскурсия по Рас-Аль-Хайме и Полёт на шаре в РАК", category: "Обзорные",
      schedule: "Каждый день (воздушный шар — на рассвете, 50–60 мин)",
      summary: "Набережная Аль Хор, форт Дая, старый город, Национальный музей (опция Жемчужная ферма +$72/$34) или полёт на шаре.",
      tariffs: [
        { id: "rak-city", name: "Экскурсия по Рас-Аль-Хайме (до 6 чел.)", adultUsd: 300, pricingType: "per_unit", unitLabel: "машина" },
        { id: "rak-bal", name: "Полёт на воздушном шаре (реб. 5–11 лет)", adultUsd: 300, childUsd: 275, badge: "Рассвет" },
      ],
    },
    {
      id: "rak-safari", title: "Сафари на джипах и Экстрим сафари (из РАК / УАК)", category: "Пустыня",
      schedule: "Каждый день",
      summary: "Сафари, Мега сафари (+30 мин багги/квадроцикл) и Экстрим сафари 60 мин. Ужин к экстриму +$15/чел.",
      tariffs: [
        { id: "rak-saf", name: "Сафари на джипах (группа)", adultUsd: 45, childUsd: 40 },
        { id: "rak-msaf", name: "Мега сафари (группа)", adultUsd: 100, childUsd: 100 },
        { id: "rak-sc", name: "Сафари индивидуальная машина (до 6 чел.)", adultUsd: 270, pricingType: "per_unit", unitLabel: "машина" },
        { id: "rak-q1", name: "Экстрим: Квадроцикл 1-местный (60 мин)", adultUsd: 90, pricingType: "per_unit", unitLabel: "квадроцикл" },
        { id: "rak-b2", name: "Экстрим: Багги 2-местное (Polaris 1000cc)", adultUsd: 150, pricingType: "per_unit", unitLabel: "багги" },
        { id: "rak-b4", name: "Экстрим: Багги 4-местное (Polaris 1000cc)", adultUsd: 230, pricingType: "per_unit", unitLabel: "багги" },
      ],
    },
    {
      id: "rak-parks", title: "Парки о. Яс, Музеи Абу-Даби, Miracle+GV, Дубай Сафари Парк", category: "Парки с трансфером",
      schedule: "Яс/Музеи/Сафари Парк: Вт, Чт · Miracle+GV: Пн, Ср, Сб",
      summary: "Входные билеты + групповой трансфер туда и обратно из отелей РАК и УАК.",
      tariffs: [
        { id: "rak-y1", name: "Остров Яс: 1 парк (Ferrari / Warner / Yas) + обед", adultUsd: 140, childUsd: 135 },
        { id: "rak-ysw", name: "Остров Яс: SeaWorld + обед", adultUsd: 145, childUsd: 140 },
        { id: "rak-y2", name: "Остров Яс: Любые 2 парка + обед", adultUsd: 150, childUsd: 145 },
        { id: "rak-m2", name: "Музеи Абу-Даби: 2 музея на выбор", adultUsd: 75, childUsd: 30 },
        { id: "rak-mtl", name: "Музеи Абу-Даби: teamLab + 1 музей", adultUsd: 100, childUsd: 45 },
        { id: "rak-mg", name: "Miracle Garden + Global Village", adultUsd: 80, childUsd: 60 },
        { id: "rak-dsp", name: "Дубай Сафари Парк (стандарт)", adultUsd: 45, childUsd: 30 },
        { id: "rak-dspe", name: "Дубай Сафари Парк + Explorer Safari", adultUsd: 75, childUsd: 65 },
      ],
    },
    {
      id: "rak-sea", title: "Морская прогулка на катере и Рыбалка (РАК)", category: "Море и воздух",
      schedule: "Каждый день (трансфер включён, до 6 чел.)",
      summary: "Индивидуальный катер или рыбалка со снастями, наживкой и напитками.",
      tariffs: [
        { id: "rak-bt2", name: "Катер (2 ч, до 6 чел.)", adultUsd: 400, pricingType: "per_unit", unitLabel: "катер" },
        { id: "rak-bt3", name: "Катер (3 ч, до 6 чел.)", adultUsd: 500, pricingType: "per_unit", unitLabel: "катер" },
        { id: "rak-f4", name: "Рыбалка (4 ч, до 6 чел.)", adultUsd: 600, pricingType: "per_unit", unitLabel: "лодка" },
        { id: "rak-f5", name: "Рыбалка (5 ч, до 6 чел.)", adultUsd: 700, pricingType: "per_unit", unitLabel: "лодка" },
      ],
    },
  ],
  transfers: [
    { vehicle: "Трансфер в Дубай Молл", service: "Групповой (Пн, Ср, Сб, 5 ч в Дубай Молле)", prices: "взр. $40 / реб. $30", orderUsd: 40, orderLabel: "Трансфер в Дубай Молл из РАК" },
    { vehicle: "Minivan, до 6 чел.", service: "С водителем (12 ч) / с гидом", prices: "Вод.: $200 Дубай · $300 Абу-Даби | Гид: $500/8ч · $600/10ч", extraHour: "+$25–50/ч", orderUsd: 200, orderLabel: "Minivan 6 чел. в Дубай" },
    { vehicle: "Minivan, до 8 / 9–11 чел.", service: "С водителем / с гидом", prices: "Вод. 9–11: $300 Дубай · $370 Абу-Даби | Гид: от $550", extraHour: "+$25–50/ч", orderUsd: 300, orderLabel: "Minivan 9–11 чел." },
    { vehicle: "Chevrolet Camaro, 3 чел.", service: "С водителем / с гидом", prices: "Вод.: $400/8ч · $500/10ч | Гид: $550/$650", extraHour: "+$50 / час", orderUsd: 400, orderLabel: "Camaro из РАК (8 ч)" },
  ],
  transferNotes: ["Русскоговорящий водитель +$100. Пиковые даты: с гидом +$100, трансферы +$50."],
  pickupTable: {
    title: "Время сборов из отелей Рас-Аль-Хаймы и Умм-Аль-Кувейна",
    headers: ["Экскурсия", "Marjan Island", "Al Hamra / Mina Al Arab", "City Hotels", "Umm Al Quwain"],
    rows: [
      { name: "Современный Дубай, Дубай Молл, Miracle + GV", cells: ["14:00–14:30", "13:30–14:00", "13:15–13:45", "13:15–13:45"] },
      { name: "Ночной Дубай", cells: ["14:30–15:00", "14:00–14:30", "13:30–14:00", "14:00–14:30"] },
      { name: "Абу-Даби, Сафари Парк, о. Яс, Саадият", cells: ["09:00–09:30", "08:30–09:00", "08:00–08:30", "08:30–09:00"] },
      { name: "Индийский океан через 5 эмиратов", cells: ["08:00–08:30", "08:00–08:30", "07:30–08:00", "08:00–08:30"] },
      { name: "Оман — Мусандам", cells: ["09:30–10:00", "09:00–09:30", "08:45–09:15", "08:45–09:15"] },
      { name: "Две жемчужины Востока", cells: ["08:00–08:30", "07:30–08:00", "07:15–07:45", "—"] },
      { name: "Сафари, экстрим сафари", cells: ["15:00–16:00", "15:00–16:00", "15:00–16:00", "15:00–16:00"] },
    ],
  },
};
