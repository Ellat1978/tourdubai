import { FileDown, FileText } from "lucide-react";
import { PDF_CATALOGS, SITE_CONFIG } from "@/data/tickets";

export default function PdfCatalogsSection() {
  return (
    <section
      id="pdf-catalogs"
      className="border-t border-slate-200 bg-slate-50 py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
              {SITE_CONFIG.seasonLabel}
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              PDF-каталоги для скачивания
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Полные прайсы с программами, расписаниями сборов из отелей и
              ценами в USD (оплата у нас — в рублях по курсу ЦБ РФ + 5%).
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PDF_CATALOGS.map((cat) => (
            <a
              key={cat.id}
              href={`/catalogs/${cat.fileName}`}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 transition group-hover:bg-sky-600 group-hover:text-white">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {cat.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold">
                <span className="text-slate-400">PDF · {cat.pages} стр.</span>
                <span className="inline-flex items-center gap-1.5 text-sky-600 group-hover:text-sky-700">
                  <FileDown className="h-4 w-4" />
                  Открыть / Скачать
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
