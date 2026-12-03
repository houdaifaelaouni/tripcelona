/*
 * Hero of the product page: navy band with the next departure pill, the Lora
 * headline (the part after the colon in yellow italic) and the area line, in
 * the same visual language as the campaign landings. Page copy above the price
 * only — the booking panel and the rest of the page keep their own styles.
 */
import { CalendarDays, MapPin } from "lucide-react";
import { Lora } from "next/font/google";
import { createT } from "@/lib/i18n/translate";
import type { Locale } from "@/lib/i18n/config";
import { formatDateLong } from "@/lib/tours/format";
import type { TourDetail } from "@/lib/tours/types";

const lora = Lora({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-lora",
});

const serif = "font-[family-name:var(--font-lora)]";

/** "Village de Noël de Le Barcarès: Navidad junto al mar" -> two lines. */
function splitTitle(title: string): [string, string | null] {
  const at = title.indexOf(":");
  if (at < 0) return [title, null];
  const head = title.slice(0, at).trim();
  const tail = title.slice(at + 1).trim();
  return tail ? [head, tail] : [title, null];
}

export function TourHero({ tour, locale }: { tour: TourDetail; locale: Locale }) {
  const t = createT(locale);
  const next = tour.departures.find((d) => d.status === "open" && d.seatsLeft > 0) ?? null;
  const [head, tail] = splitTitle(tour.title);

  return (
    <div
      className={`${lora.variable} relative overflow-hidden rounded-[22px] bg-[#04224B] px-6 py-8 text-white sm:rounded-[28px] md:px-10 md:py-10`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-16 size-64 rounded-full bg-[radial-gradient(closest-side,rgba(252,185,44,0.22),transparent)] md:size-80"
      />
      <div className="relative">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[13px] font-semibold">
          <CalendarDays aria-hidden className="size-4 text-yellow" />
          {next ? formatDateLong(next.startsAt, locale) : t("Nuevas fechas próximamente")}
        </p>
        <h1
          className={`${serif} mt-5 max-w-[720px] text-[clamp(30px,4.2vw,54px)] leading-[1.1] font-bold tracking-[-0.02em]`}
        >
          {head}
          {tail && <em className="mt-1 block text-yellow italic">{tail}</em>}
        </h1>
        {tour.area && (
          <p className="mt-5 flex items-center gap-1.5 text-sm font-medium text-[#B5C3D7]">
            <MapPin aria-hidden size={16} />
            {tour.area} · {t("salida desde Barcelona")}
          </p>
        )}
      </div>
    </div>
  );
}
