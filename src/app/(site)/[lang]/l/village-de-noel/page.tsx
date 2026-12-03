import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { VillageDeNoel } from "@/components/landings/designs/village-de-noel";
import { PageSkeleton } from "@/components/ui/page-skeleton";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getSiteSettings } from "@/lib/settings";
import { getPublishedTours } from "@/lib/tours/queries";

/*
 * The Christmas campaign's own page, at /l/village-de-noel. It renders the
 * design directly instead of waiting for a landing row in Admin > Landings, so
 * the menu link works on a fresh install; when the owner does publish a
 * landing with this slug, the design is the same one.
 *
 * Ad landing pages are never indexed: they would compete with the real pages.
 */
const TOUR_SLUG = "village-de-noel-le-barcares";

export const metadata: Metadata = {
  title: "Le Village de Noël desde Barcelona · Sáb 12 dic",
  robots: { index: false, follow: false },
};

export default function VillageLandingPage({ params }: PageProps<"/[lang]/l/village-de-noel">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Body params={params} />
    </Suspense>
  );
}

async function Body({ params }: { params: PageProps<"/[lang]/l/village-de-noel">["params"] }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [tours, settings] = await Promise.all([getPublishedTours(lang), getSiteSettings()]);
  const tour = tours.find((x) => x.slug === TOUR_SLUG) ?? null;
  return (
    <VillageDeNoel
      landing={{
        id: "village-de-noel",
        slug: "village-de-noel",
        title: "Le Village de Noël de Le Barcarès desde Barcelona",
        brief: null,
        status: "published",
        tourSlug: tour?.slug ?? null,
      }}
      tour={tour}
      locale={lang as Locale}
      meetingPoint={settings.meetingPoint}
      phoneDisplay={settings.phoneDisplay}
    />
  );
}
