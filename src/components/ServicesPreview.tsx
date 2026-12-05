import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { getServices } from "@/data/services";
import { getContent, type Locale } from "@/lib/i18n";
import { revealDelay } from "@/lib/utils";

export function ServicesPreview({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const services = getServices(locale);

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section-pad scroll-mt-24"
    >
      <div className="container-page">
        <div data-reveal>
          <SectionHeading
            id="services-title"
            kicker={t.servicesSection.kicker}
            title={t.servicesSection.title}
            intro={t.servicesSection.intro}
          />
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {services.map((service, index) => (
            <Link
              key={service.slug}
              href={`/${locale}/services/${service.slug}`}
              className="card group flex h-full flex-col p-6 transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-navy/10 sm:p-7"
              data-reveal
              style={revealDelay(index)}
            >
              <span
                aria-hidden="true"
                className="block h-1.5 w-10 rounded-full bg-gold"
              />
              <h3 className="mt-5 font-display text-xl font-bold text-heading">
                {service.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {service.intro}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-gold-ink">
                {t.servicesSection.cta}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8" data-reveal>
          <Link href={`/${locale}/services`} className="btn btn-navy">
            {t.servicesSection.allServices}
          </Link>
        </div>
      </div>
    </section>
  );
}
