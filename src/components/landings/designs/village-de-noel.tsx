/*
 * Campaign landing for the Christmas market day trip, built from the owner's
 * wireframe (v2): navy hero with the date chip, price and facts; what you will
 * live; the day hour by hour; what is included; meeting point and FAQ. The
 * booking card sells the real departure, so the card payment goes through the
 * normal checkout (reservar?salida=…) and the ticket arrives by email.
 *
 * Campaign copy is Spanish only on purpose (the page is noindex): it is not
 * translated, so it uses plain strings instead of t().
 */
import {
  Bus,
  CalendarDays,
  Check,
  Clock,
  CreditCard,
  MapPin,
  ShieldCheck,
  Ticket,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { ButtonLink } from "@/components/ui/button";
import { PhotoCredit } from "@/components/ui/photo-credit";
import { formatDateLong, formatPrice, formatTime } from "@/lib/tours/format";
import type { Departure, TourSummary } from "@/lib/tours/types";
import type { LandingProps } from "../default-landing";

/** The departure this page advertises (Sáb 12 dic 2026). */
const TARGET_DAY = "2026-12-12";
const TZ = "Europe/Madrid";

/** Calendar day of an instant in Madrid, as YYYY-MM-DD. */
function madridDay(iso: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(iso));
}

function pickDeparture(tour: TourSummary | null): Departure | null {
  const open = (tour?.departures ?? []).filter((d) => d.status === "open" && d.seatsLeft > 0);
  return open.find((d) => madridDay(d.startsAt) === TARGET_DAY) ?? open[0] ?? null;
}

const plan = [
  {
    time: "10:00",
    title: "Salida desde Barcelona",
    body: "Nos vemos en el punto de encuentro 15 minutos antes. El autocar sale puntual.",
  },
  {
    time: "12:30",
    title: "Llegada a Le Barcarès",
    body: "Entramos al Village de Noël con la entrada ya incluida.",
  },
  {
    time: "12:30 – 19:30",
    title: "Tarde libre en el pueblo navideño",
    body: "Casetas, luces, pista de hielo, atracciones y puestos de comida. El guía te indica la hora y el punto de reencuentro.",
  },
  { time: "19:30", title: "Regreso a Barcelona", body: "Salimos del recinto a la hora indicada." },
  {
    time: "22:00",
    title: "Llegada a Barcelona",
    body: "Hora aproximada, según el tráfico.",
  },
];

const highlights = [
  {
    title: "Casitas y luces",
    body: "Calles de chalets de madera, abetos nevados y casas de jengibre gigantes a orillas del mar.",
  },
  {
    title: "Pista de hielo y atracciones",
    body: "Patinaje, noria y juegos para los más pequeños dentro del recinto (se pagan aparte).",
  },
  {
    title: "Dulces y vino caliente",
    body: "Crepês, churros, chocolate y puestos de comida para pasar la tarde sin prisa.",
  },
  {
    title: "El Lydia iluminado",
    body: "El histórico paquebote del puerto, vestido de Navidad, es la foto del día.",
  },
];

const included = [
  "Autocar de ida y vuelta desde Barcelona",
  "Entrada al Village de Noël",
  "Guía de Tripcelona durante todo el día",
];

const notIncluded = [
  "Comidas y bebidas en los puestos",
  "Pista de hielo y atracciones",
  "Compras y gastos personales",
];

const tips = [
  { title: "DNI o pasaporte", body: "Vamos a Francia: llévalo en vigor, también los niños." },
  { title: "Ropa de abrigo", body: "Junto al mar refresca mucho por la tarde." },
  { title: "Calzado cómodo", body: "Dentro del recinto se camina bastante." },
  { title: "Paga en euros", body: "En la mayoría de puestos aceptan tarjeta." },
];

const faqs = [
  {
    q: "¿Necesito documentación?",
    a: "Sí. Le Barcarès está en Francia, así que lleva tu DNI o pasaporte en vigor.",
  },
  {
    q: "¿La entrada al recinto está incluida?",
    a: "Sí, la entrada al Village de Noël está incluida en el precio de la excursión.",
  },
  {
    q: "¿A qué hora volvemos?",
    a: "Salimos de Le Barcarès a las 19:30 y llegamos a Barcelona hacia las 22:00, según el tráfico.",
  },
  {
    q: "¿Puedo ir con niños?",
    a: "Sí, es un plan familiar. Los menores tienen que ir acompañados y llevar su documentación.",
  },
];

export function VillageDeNoel({ tour, locale, meetingPoint }: LandingProps) {
  const departure = pickDeparture(tour);
  const priceCents = departure?.priceCents ?? tour?.priceFromCents ?? 4000;
  const bookingHref = departure
    ? `/reservar?salida=${departure.id}`
    : tour
      ? `/excursiones/${tour.slug}`
      : "/ofertas-de-viajes";
  const meetingShort = meetingPoint.split(",")[0]?.trim() || meetingPoint;
  const photos = (tour?.gallery ?? []).slice(1, 4);

  return (
    <>
      {/* Hero ------------------------------------------------------------------ */}
      <section
        aria-labelledby="village-heading"
        className="relative isolate overflow-hidden bg-brand-primary text-white md:bg-ink"
      >
        {/* On a phone the photo is a full-bleed band at the top of the page and
            the copy is pulled up over its lower edge, the way the v2 mock does
            it. From md up the same photo is the section background. */}
        <div className="relative h-[78vh] min-h-[520px] md:absolute md:inset-0 md:-z-20 md:h-auto md:min-h-0">
          {tour?.image && (
            <Image
              src={tour.image.url}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_45%] md:object-center"
            />
          )}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-brand-primary/55 via-transparent via-20% to-brand-primary md:from-ink/95 md:via-brand-primary/85 md:to-ink/95"
          />
        </div>
        <div className="container-site relative z-10 -mt-[190px] grid gap-12 pb-14 md:mt-0 md:pt-24 md:pb-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold ring-1 ring-white/25 ring-inset">
              <CalendarDays aria-hidden className="size-4 text-yellow" />
              {departure ? formatDateLong(departure.startsAt, locale) : "Sábado 12 de diciembre"}
            </p>
            <h1
              id="village-heading"
              className="mt-6 text-4xl leading-[1.05] font-semibold tracking-[-0.03em] md:text-6xl"
            >
              Le Village de Noël
              <span className="mt-2 block text-yellow">desde Barcelona</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/85">
              {tour?.summary ??
                "Un día de Navidad en el sur de Francia: el gran pueblo navideño de Le Barcarès, con el autocar y la entrada incluidos."}
            </p>
            <ul className="mt-7 flex flex-wrap gap-2 text-sm font-semibold">
              {[
                { icon: Bus, label: "Autocar ida y vuelta" },
                { icon: Ticket, label: "Entrada incluida" },
                { icon: Clock, label: "10:00 – 22:00 h" },
                { icon: MapPin, label: `Salida: ${meetingShort}` },
              ].map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 ring-1 ring-white/15 ring-inset"
                >
                  <Icon aria-hidden className="size-4 text-yellow" />
                  {label}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <p className="flex items-baseline gap-2">
                <span className="font-semibold text-4xl text-yellow md:text-5xl">
                  {formatPrice(priceCents, locale)}
                </span>
                <span className="text-sm text-white/70">
                  por persona
                  <br />
                  todo incluido*
                </span>
              </p>
              <ButtonLink
                href={bookingHref}
                size="lg"
                shape="pill"
                className="bg-yellow text-ink hover:bg-yellow/90"
              >
                Reservar mi plaza
              </ButtonLink>
            </div>
            {departure && (
              <p className="mt-3 text-sm text-white/70">
                {departure.seatsLeft === 1
                  ? "Queda 1 plaza libre"
                  : `Quedan ${departure.seatsLeft} plazas libres`}{" "}
                · Pago seguro con tarjeta
              </p>
            )}
          </div>
          {tour?.image && (
            <figure className="relative hidden overflow-hidden rounded-3xl bg-brand-primary shadow-2xl ring-1 ring-white/15 ring-inset md:block">
              <Image
                src={tour.image.url}
                alt={tour.image.alt || "Village de Noël de Le Barcarès"}
                width={900}
                height={1125}
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="aspect-[4/5] w-full object-cover"
              />
              {departure && (
                <figcaption className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-yellow px-4 py-3 text-ink shadow-lg">
                  <span className="text-3xl leading-none font-semibold">
                    {new Intl.DateTimeFormat("es-ES", { day: "numeric", timeZone: TZ }).format(
                      new Date(departure.startsAt),
                    )}
                  </span>
                  <span className="text-[11px] leading-tight font-bold tracking-[0.1em] uppercase">
                    {new Intl.DateTimeFormat("es-ES", { month: "short", timeZone: TZ })
                      .format(new Date(departure.startsAt))
                      .replace(".", "")
                      .toUpperCase()}
                    <br />
                    Diciembre
                  </span>
                </figcaption>
              )}
              <PhotoCredit credit={tour.image.credit} className="top-3 right-3 bottom-auto" />
            </figure>
          )}
        </div>
      </section>

      {/* Qué vas a vivir ------------------------------------------------------- */}
      <section aria-labelledby="vivir-heading" className="container-site py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-[0.12em] text-brand-secondary uppercase">
            Qué vas a vivir
          </p>
          <h2
            id="vivir-heading"
            className="mt-3 text-3xl leading-[1.15] font-semibold tracking-[-0.03em] text-primary md:text-[2.5rem]"
          >
            Un pueblo entero dedicado a la Navidad
          </h2>
          <p className="mt-4 text-lg text-tertiary">
            Cada invierno, Le Barcarès monta uno de los mercados navideños más conocidos del sur de
            Francia: calles de casitas iluminadas junto al mar, música y olor a dulces recién
            hechos.
          </p>
        </div>
        {/* Swipeable strip on a phone, as in the v2 mock; a grid from sm up. */}
        <ul className="mt-10 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0">
          {highlights.map((h) => (
            <li
              key={h.title}
              className="flex-[0_0_78%] snap-start rounded-2xl bg-primary p-6 ring-1 ring-secondary ring-inset sm:flex-auto"
            >
              <h3 className="text-lg font-semibold text-primary">{h.title}</h3>
              <p className="mt-1.5 text-sm text-tertiary">{h.body}</p>
            </li>
          ))}
        </ul>
        {photos.length > 0 && (
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {photos.map((p) => (
              <li
                key={p.url}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary ring-1 ring-secondary ring-inset"
              >
                <Image
                  src={p.url}
                  alt={p.alt || ""}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
                <PhotoCredit credit={p.credit} link={false} />
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* El día hora a hora ---------------------------------------------------- */}
      <section aria-labelledby="dia-heading" className="bg-secondary py-16 md:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.12em] text-brand-secondary uppercase">
              El día, hora a hora
            </p>
            <h2
              id="dia-heading"
              className="mt-3 text-3xl leading-[1.15] font-semibold tracking-[-0.03em] text-primary md:text-[2.5rem]"
            >
              De Barcelona al pueblo navideño y vuelta
            </h2>
            <p className="mt-4 text-lg text-tertiary">
              Salimos por la mañana, comemos junto al mar y volvemos de noche, con todas las luces
              encendidas.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={bookingHref} size="lg">
                Reservar plaza
              </ButtonLink>
              {tour && (
                <ButtonLink href={`/excursiones/${tour.slug}`} variant="outline" size="lg">
                  Ver la excursión completa
                </ButtonLink>
              )}
            </div>
          </div>
          <ol className="relative space-y-5 border-l-2 border-brand-100 pl-6">
            {plan.map((p) => (
              <li key={p.time} className="relative">
                <span
                  aria-hidden
                  className="absolute top-2 -left-[31px] size-3 rounded-full bg-brand-secondary ring-4 ring-secondary"
                />
                <p className="text-sm font-bold text-brand-secondary">{p.time}</p>
                <h3 className="mt-0.5 text-base font-semibold text-primary">{p.title}</h3>
                <p className="mt-1 text-sm text-tertiary">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Incluido / no incluido ----------------------------------------------- */}
      <section aria-labelledby="incluye-heading" className="container-site py-16 md:py-24">
        <h2
          id="incluye-heading"
          className="text-3xl leading-[1.15] font-semibold tracking-[-0.03em] text-primary md:text-[2.5rem]"
        >
          Qué incluye el precio
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-brand-50 p-6 md:p-8">
            <h3 className="text-sm font-bold tracking-[0.12em] text-primary uppercase">Incluido</h3>
            <ul className="mt-4 space-y-3">
              {included.map((i) => (
                <li key={i} className="flex gap-3 text-sm text-primary">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-secondary" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-secondary p-6 md:p-8">
            <h3 className="text-sm font-bold tracking-[0.12em] text-tertiary uppercase">
              No incluido
            </h3>
            <ul className="mt-4 space-y-3">
              {notIncluded.map((i) => (
                <li key={i} className="flex gap-3 text-sm text-tertiary">
                  <X aria-hidden className="mt-0.5 size-5 shrink-0 text-fg-quaternary" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-sm text-tertiary">
          * Todo incluido se refiere a transporte y entrada al recinto. Las comidas, las atracciones
          y las compras van por tu cuenta.
        </p>
      </section>

      {/* Punto de encuentro --------------------------------------------------- */}
      <section
        aria-labelledby="encuentro-heading"
        className="border-t border-secondary py-16 md:py-24"
      >
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="rounded-2xl bg-brand-primary p-8 text-white">
            <h2 id="encuentro-heading" className="text-2xl font-semibold md:text-3xl">
              Punto de encuentro
            </h2>
            <p className="mt-2 text-white/85">{meetingPoint}</p>
            <p className="mt-4 text-sm">
              Salida{" "}
              <strong className="text-yellow">
                {departure ? formatTime(departure.startsAt, locale) : "10:00"}
              </strong>{" "}
              · Estamos 15 minutos antes para repartir los billetes.
            </p>
            <ButtonLink
              href={bookingHref}
              size="lg"
              className="mt-6 bg-yellow text-ink hover:bg-yellow/90"
            >
              Reservar mi plaza
            </ButtonLink>
            <p className="mt-4 text-xs text-white/60">
              Si vienes en coche, hay aparcamientos de pago en la zona.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {tips.map((t) => (
              <li
                key={t.title}
                className="rounded-xl bg-primary p-5 ring-1 ring-secondary ring-inset"
              >
                <p className="font-semibold text-primary">{t.title}</p>
                <p className="mt-1 text-sm text-tertiary">{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Preguntas ------------------------------------------------------------ */}
      <section aria-labelledby="faq-heading" className="bg-secondary py-16 md:py-24">
        <div className="container-site max-w-3xl">
          <h2
            id="faq-heading"
            className="text-3xl leading-[1.15] font-semibold tracking-[-0.03em] text-primary md:text-[2.5rem]"
          >
            Preguntas frecuentes
          </h2>
          <div className="mt-8 divide-y divide-secondary border-y border-secondary">
            {faqs.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md py-4 text-md font-semibold text-primary [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="text-xl leading-none text-brand-secondary group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-5 text-md text-tertiary">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Reserva y pago ------------------------------------------------------- */}
      <section aria-labelledby="reservar-heading" className="bg-ink py-16 text-white md:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.12em] text-yellow uppercase">
              Últimas plazas
            </p>
            <h2
              id="reservar-heading"
              className="mt-3 text-3xl leading-[1.15] font-semibold tracking-[-0.03em] md:text-[2.75rem]"
            >
              Reserva tu plaza y paga con tarjeta
            </h2>
            <p className="mt-4 max-w-xl text-white/80">
              Eliges cuántas personas venís, pagas con tarjeta en la pasarela segura del banco y
              recibes el ticket con código QR por email al momento.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-white/80">
              <li className="flex items-center gap-2.5">
                <ShieldCheck aria-hidden className="size-4 text-yellow" />
                Pago seguro con tarjeta (Redsys, PAYCOMET o Stripe)
              </li>
              <li className="flex items-center gap-2.5">
                <CreditCard aria-hidden className="size-4 text-yellow" />
                Confirmación y ticket por email en cuanto se autoriza el pago
              </li>
              <li className="flex items-center gap-2.5">
                <Ticket aria-hidden className="size-4 text-yellow" />
                Plazas limitadas a las del autocar
              </li>
            </ul>
          </div>
          <div className="rounded-2xl bg-primary p-6 text-primary shadow-xl md:p-8">
            <h3 className="text-xl font-semibold text-primary">
              {departure
                ? formatDateLong(departure.startsAt, locale)
                : "Sábado 12 de diciembre de 2026"}
            </h3>
            <dl className="mt-5 divide-y divide-secondary border-t border-secondary text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-tertiary">Salida</dt>
                <dd className="font-semibold">
                  {departure ? formatTime(departure.startsAt, locale) : "10:00"}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-tertiary">Regreso</dt>
                <dd className="font-semibold">
                  {departure?.endsAt ? formatTime(departure.endsAt, locale) : "22:00"}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-tertiary">Punto de encuentro</dt>
                <dd className="max-w-[60%] text-right">{meetingPoint}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-tertiary">Precio por persona</dt>
                <dd className="font-semibold">{formatPrice(priceCents, locale)}</dd>
              </div>
              {departure && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-tertiary">Plazas libres</dt>
                  <dd className="font-semibold">{departure.seatsLeft}</dd>
                </div>
              )}
            </dl>
            <ButtonLink
              href={bookingHref}
              size="lg"
              className="mt-6 w-full"
              aria-label="Reservar y pagar con tarjeta"
            >
              Reservar y pagar con tarjeta
            </ButtonLink>
            <p className="mt-3 text-center text-xs text-tertiary">
              Te llevamos a la pasarela segura del banco. Sin cargos de gestión.
            </p>
            {tour && (
              <p className="mt-4 text-center text-sm">
                <Link
                  href={`/excursiones/${tour.slug}`}
                  className="font-semibold text-brand-secondary underline underline-offset-2"
                >
                  Ver todos los detalles de la excursión
                </Link>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Barra fija en el móvil ------------------------------------------------ */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 bg-primary px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgb(0_0_0/0.15)] md:hidden">
        <p className="text-primary">
          <span className="block text-xl font-semibold">{formatPrice(priceCents, locale)}</span>
          <span className="block text-xs text-tertiary">por persona · todo incluido</span>
        </p>
        <ButtonLink href={bookingHref} size="md" shape="pill">
          Reservar plaza
        </ButtonLink>
      </div>
    </>
  );
}
