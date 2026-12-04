/*
 * Hero of the product page: the tour's cover photo as a full background under a
 * navy scrim, with the next departure pill, the Lora headline (the part after
 * the colon in yellow italic) and the area line — the same navy/serif language
 * as the campaign landings, so the campaign page and the product page it links
 * to read as one brand. Only the area above the price: the booking panel and
 * the rest of the page keep their own styles.
 */
import { CalendarDays, MapPin } from "lucide-react";
import Image from "next/image";
import { Lora } from "next/font/google";
import { PhotoCredit } from "@/components/ui/photo-credit";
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
  const cover = tour.image ?? tour.images[0] ?? null;

  return (
    <section
      aria-labelledby="tour-heading"
      className={`${lora.variable} relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#04224B] px-6 pt-24 pb-8 text-white sm:rounded-[28px] md:min-h-[540px] md:px-10 md:pb-12`}
    >
      {cover && (
        <>
          <Image
            src={cover.url}
            alt=""
            fill
            priority
            sizes="(min-width: 1080px) 760px, 100vw"
            className="-z-10 object-cover object-center"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,34,75,0.45)_0%,rgba(4,34,75,0.72)_45%,#04224B_100%)] md:bg-[linear-gradient(180deg,rgba(4,34,75,0.35)_0%,rgba(4,34,75,0.58)_45%,rgba(4,34,75,0.97)_100%)]"
          />
        </>
      )}
      {cover?.credit && <PhotoCredit credit={cover.credit} className="top-4 right-4" />}
      <div className="relative">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#04224B]/55 px-3.5 py-2 text-[13px] font-semibold backdrop-blur-sm">
          <CalendarDays aria-hidden className="size-4 text-yellow" />
          {next ? formatDateLong(next.startsAt, locale) : t("Nuevas fechas próximamente")}
        </p>
        <h1
          id="tour-heading"
          className={`${serif} mt-4 max-w-[760px] text-[clamp(30px,4.2vw,54px)] leading-[1.08] font-bold tracking-[-0.02em] [text-shadow:0_2px_24px_rgba(4,34,75,0.45)]`}
        >
          {head}
          {tail && (
            <>
              {/* Keeps the full title ("Head: tail") for screen readers and search engines. */}
              <span className="sr-only">: </span>
              <em className="mt-1 block text-yellow italic">{tail}</em>
            </>
          )}
        </h1>
        {tour.area && (
          <p className="mt-4 flex items-center gap-1.5 text-sm font-medium text-white/85">
            <MapPin aria-hidden size={16} className="text-yellow" />
            {tour.area} · {t("salida desde Barcelona")}
          </p>
        )}
      </div>
    </section>
  );
}
