import type { Metadata } from "next";
import { DeparturesTable, HowItWorks } from "@/components/home/alive";
import {
  AnnouncementBar,
  DestinationStrip,
  findNextTrip,
  GroupsBanner,
  HomeFaq,
  LandingHero,
  minPriceCents,
  WhyTripcelona,
} from "@/components/home/landing";
import { ContactSection } from "@/components/home/sections";
import { Testimonials } from "@/components/home/testimonials";
import { getApprovedReviews, getPublishedFaqs } from "@/lib/content/queries";
import { createT } from "@/lib/i18n/translate";
import { pageMeta } from "@/lib/i18n/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { isLocale } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import { destinations } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings";
import { getSiteContent } from "@/lib/site-content";
import { DEFAULT_HERO_VIDEO_URL } from "@/lib/site-content-shared";
import { library, slotPhoto } from "@/lib/photos/library";
import { TourCard } from "@/components/tours/tour-card";
import { ButtonLink } from "@/components/ui/button";
import { getPublishedTours } from "@/lib/tours/queries";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = createT(lang);
  const { home } = await getSiteContent();
  return pageMeta(lang, "/", {
    title: t(home.seoTitle),
    description: t(home.seoDescription),
  });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang: locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = createT(locale);
  const [tours, faqs, reviews, site, { home }] = await Promise.all([
    getPublishedTours(locale),
    getPublishedFaqs(locale).catch(() => []),
    getApprovedReviews().catch(() => []),
    getSiteSettings(),
    getSiteContent(),
  ]);
  // Every home photo comes from the curated library and is used only here,
  // so none repeats a tour card or another page.
  const areaPhotos = Object.fromEntries(
    destinations.map((d) => [d.area, slotPhoto(`strip-${d.area}`)]),
  );
  const video = library.heroVideo;
  const usesLibraryVideo = home.heroVideoUrl === DEFAULT_HERO_VIDEO_URL;
  const next = findNextTrip(tours);
  const bySoonest = [...tours].sort(
    (a, b) =>
      (a.departures[0] ? Date.parse(a.departures[0].startsAt) : Infinity) -
      (b.departures[0] ? Date.parse(b.departures[0].startsAt) : Infinity),
  );

  return (
    <>
      <JsonLd data={[organizationJsonLd(site), websiteJsonLd(locale)]} />
      <AnnouncementBar next={next} locale={locale} />
      <LandingHero
        locale={locale}
        photo={{ url: video.poster, alt: "", credit: video.credit }}
        videoSrc={home.heroVideoUrl || undefined}
        mobileVideo={video.mobile}
        videoCredit={usesLibraryVideo ? video.credit : undefined}
        next={next}
        fromCents={minPriceCents(tours)}
        title={home.heroTitle}
        lead={home.heroLead}
      />

      <section aria-labelledby="tripcelona-video-heading" className="container-site py-12 md:py-16">
        <h2
          id="tripcelona-video-heading"
          className="mb-6 text-center text-2xl font-semibold tracking-tight text-primary md:text-3xl"
        >
          {t("Descubre Tripcelona en vídeo")}
        </h2>
        <div className="mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-2xl bg-secondary">
          <iframe
            src="https://streamable.com/e/2qkppe?"
            title={t("Vídeo de Tripcelona")}
            allow="fullscreen"
            allowFullScreen
            loading="lazy"
            className="size-full border-0"
          />
        </div>
      </section>

      <section aria-labelledby="tours-heading" className="container-site py-16 md:py-24">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[13px] font-medium tracking-[0.03em] text-brand-secondary">
              {t("Próximas salidas")}
            </p>
            <h2
              id="tours-heading"
              className="mt-3 scroll-mt-24 text-3xl leading-[1.15] font-semibold tracking-[-0.03em] text-primary md:text-[2.5rem]"
            >
              {t("Elige tu próxima excursión")}
            </h2>
            <p className="mt-4 text-lg text-tertiary">
              {bySoonest.length === 1
                ? t("1 excursión de un día con salida desde Barcelona.")
                : t("{n} excursiones de un día con salida desde Barcelona.", {
                    n: bySoonest.length,
                  })}
            </p>
          </div>
          <ButtonLink href="/ofertas-de-viajes" variant="outline">
            {t("Ver todas las ofertas")}
          </ButtonLink>
        </div>
        {bySoonest.length === 0 ? (
          <div className="rounded-xl bg-secondary px-6 py-12 text-center ring-1 ring-secondary ring-inset">
            <h3 className="text-lg font-semibold text-primary">
              {t("Estamos preparando nuevas salidas")}
            </h3>
            <p className="mt-2 text-tertiary">
              {t("Vuelve pronto para descubrir nuestros próximos viajes.")}
            </p>
          </div>
        ) : (
          <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {bySoonest.map((tour, index) => (
              <li key={tour.slug} className="flex">
                <TourCard tour={tour} priority={index < 2} locale={locale} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <WhyTripcelona
        photo={slotPhoto("home-why")}
        title={home.whyTitle}
        reasons={home.reasons}
        locale={locale}
      />
      <HowItWorks title={home.stepsTitle} steps={home.steps} locale={locale} />
      <DeparturesTable tours={tours} locale={locale} />
      <Testimonials reviews={reviews} />
      <DestinationStrip photos={areaPhotos} locale={locale} />
      <GroupsBanner
        photo={slotPhoto("home-groups")}
        phoneHref={site.phoneHref}
        phoneDisplay={site.phoneDisplay}
        title={home.groupsTitle}
        groupPoints={home.groupPoints}
        locale={locale}
      />
      <HomeFaq faqs={faqs.slice(0, 6)} whatsappHref={site.whatsappHref} locale={locale} />
      <ContactSection
        phoneHref={site.phoneHref}
        phoneDisplay={site.phoneDisplay}
        whatsappHref={site.whatsappHref}
        meetingPoint={site.meetingPoint}
        locale={locale}
      />
    </>
  );
}
