"use client";

/*
 * Opinions carousel: a row of cards that scrolls with snap points and two
 * arrow buttons. Only real opinions approved in the admin are shown, and the
 * section does not render at all until there is at least one.
 */
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useRef, useState } from "react";
import type { Review } from "@/lib/content/queries";
import { useT } from "@/components/i18n/provider";
import { SectionHeader } from "./sections";

const LONG = 240;

function initials(name: string): string {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "");
  return letters.join("") || "?";
}

function ReviewCard({ review }: { review: Review }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const long = review.text.length > LONG;
  return (
    <li className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
      <figure className="flex h-full flex-col rounded-3xl bg-primary p-7 shadow-lg ring-1 ring-secondary ring-inset">
        <svg aria-hidden viewBox="0 0 32 24" className="h-6 w-8 text-brand-300" fill="currentColor">
          <path d="M0 24V14.4C0 6.4 4.5 1.3 12 0l1.6 3.2C9.7 4.5 8 7 7.8 10H13v14H0Zm19 0V14.4C19 6.4 23.5 1.3 31 0l1.6 3.2c-3.9 1.3-5.6 3.8-5.8 6.8H32v14H19Z" />
        </svg>
        {review.rating && (
          <p
            className="mt-4 flex gap-0.5"
            role="img"
            aria-label={t("{n} de 5 estrellas", { n: review.rating })}
          >
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                aria-hidden
                className={
                  i < review.rating!
                    ? "size-4 fill-[#fcb92c] text-[#fcb92c]"
                    : "size-4 text-quaternary"
                }
              />
            ))}
          </p>
        )}
        <blockquote
          className={
            "mt-4 text-md whitespace-pre-line text-secondary " + (open ? "" : "line-clamp-6")
          }
        >
          {review.text}
        </blockquote>
        {long && (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="mt-3 self-start rounded-md text-md font-medium text-brand-secondary hover:underline"
          >
            {open ? t("Leer menos") : t("Leer más")}
          </button>
        )}
        <figcaption className="mt-auto flex items-center gap-3 pt-6">
          <span
            aria-hidden
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-sm font-semibold text-fg-brand-primary ring-1 ring-brand-200/60 ring-inset"
          >
            {initials(review.author)}
          </span>
          <span>
            <span className="block font-semibold text-primary">{review.author}</span>
            <span className="flex items-center gap-1.5 text-sm text-tertiary">
              <GoogleG className="size-4" />
              {t("Reseña de Google")}
            </span>
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

/** Google's four-colour "G", for the review source line and the section badge. */
function GoogleG({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={className}>
      <path
        fill="#EA4335"
        d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.1C12.4 13.7 17.7 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z"
      />
      <path
        fill="#FBBC05"
        d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.1z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.1 1.4-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z"
      />
    </svg>
  );
}

export function Testimonials({
  locale = "es",
  reviews,
  reviewUrl,
  summary,
}: {
  locale?: string;
  reviews: Review[];
  /** Average rating and review count shown on the Google Business Profile. */
  summary?: { rating: number; count: number };
  /** "Write a review" link from Ajustes; also the way to the profile. */
  reviewUrl?: string | null;
}) {
  const t = useT();
  const track = useRef<HTMLUListElement>(null);
  if (reviews.length === 0) return null;

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li")?.getBoundingClientRect().width ?? el.clientWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card + 24), behavior: reduce ? "auto" : "smooth" });
  };
  const arrow =
    "flex size-12 items-center justify-center rounded-full bg-primary text-primary shadow-xs ring-1 ring-primary ring-inset transition hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";

  return (
    <section
      aria-labelledby="opiniones-heading"
      className="border-t border-secondary py-16 md:py-24"
    >
      <div className="container-site">
        <SectionHeader
          id="opiniones-heading"
          eyebrow={t("Reseñas de Google")}
          title={t("Lo que dicen de nosotros en Google Maps")}
          action={
            <div className="flex flex-wrap items-center gap-3">
              {reviewUrl && (
                <a
                  href={reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary shadow-xs ring-1 ring-primary ring-inset transition hover:bg-secondary"
                >
                  <GoogleG className="size-5" />
                  {t("Escribir una reseña")}
                </a>
              )}
              {reviews.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label={t("Opiniones anteriores")}
                    onClick={() => scrollBy(-1)}
                    className={arrow}
                  >
                    <ChevronLeft aria-hidden className="size-5" />
                  </button>
                  <button
                    type="button"
                    aria-label={t("Más opiniones")}
                    onClick={() => scrollBy(1)}
                    className={arrow}
                  >
                    <ChevronRight aria-hidden className="size-5" />
                  </button>
                </>
              )}
            </div>
          }
        />
        {summary && (
          <p className="mt-6 flex flex-wrap items-center gap-2 text-md text-secondary">
            <GoogleG className="size-5" />
            <span className="font-semibold text-primary">
              {summary.rating.toLocaleString(locale, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              })}
            </span>
            <span className="flex gap-0.5" aria-hidden>
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-4 fill-[#fcb92c] text-[#fcb92c]" />
              ))}
            </span>
            <span>{t("{n} reseñas en Google", { n: summary.count })}</span>
          </p>
        )}
        {reviews.length > 0 && (
          <ul
            ref={track}
            tabIndex={0}
            aria-label={t("Opiniones de clientes")}
            className="mt-10 flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto scroll-smooth pb-6 [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
          >
            {reviews.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
