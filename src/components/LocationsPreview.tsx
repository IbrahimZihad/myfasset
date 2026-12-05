import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { getLocations } from "@/data/locations";
import { getContent, type Locale } from "@/lib/i18n";
import { revealDelay } from "@/lib/utils";

export function LocationsPreview({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const locations = getLocations(locale);

  return (
    <section
      id="locations"
      aria-labelledby="locations-title"
      className="section-pad scroll-mt-24 bg-surface"
    >
      <div className="container-page">
        <div data-reveal>
          <SectionHeading
            id="locations-title"
            kicker={t.locationsSection.kicker}
            title={t.locationsSection.title}
            intro={t.locationsSection.intro}
          />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((location, index) => (
            <Link
              key={location.slug}
              href={`/${locale}/locations/${location.slug}`}
              className="card group flex h-full flex-col p-5 transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-navy/10"
              data-reveal
              style={revealDelay(index)}
            >
              <span
                aria-hidden="true"
                className="block h-2.5 w-2.5 bg-gold"
              />
              <h3 className="mt-4 font-display text-lg font-bold text-heading">
                {location.city}
              </h3>
              <p className="mt-1 text-sm text-muted">{location.region}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-gold-ink">
                {t.locationsSection.cta}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8" data-reveal>
          <Link href={`/${locale}/locations`} className="btn btn-navy">
            {t.locationsSection.allLocations}
          </Link>
        </div>
      </div>
    </section>
  );
}
