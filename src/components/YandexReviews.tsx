export default function YandexReviews() {
  return (
    <section className="border-t border-slate-200 bg-slate-50 py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Отзывы клиентов на Яндекс Картах
        </h2>
        <div
          style={{
            width: "100%",
            height: 800,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <iframe
            src="https://yandex.ru/maps-reviews-widget/173291135648?comments"
            title="Отзывы TourDubai на Яндекс Картах"
            loading="lazy"
            style={{
              width: "100%",
              height: "100%",
              border: "1px solid #e6e6e6",
              borderRadius: 8,
              boxSizing: "border-box",
            }}
          />
          <a
            href="https://yandex.ru/maps/org/173291135648/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              boxSizing: "border-box",
              textDecoration: "none",
              color: "#b3b3b3",
              fontSize: 10,
              padding: "0 20px",
              position: "absolute",
              bottom: 8,
              width: "100%",
              textAlign: "center",
            }}
          >
            Все отзывы на Яндекс Картах
          </a>
        </div>
      </div>
    </section>
  );
}
