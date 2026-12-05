import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { BreadcrumbItem } from "@/lib/schema";

interface PageHeroProps {
  kicker: string;
  title: string;
  intro: string;
  breadcrumbs: BreadcrumbItem[];
  breadcrumbLabel: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}

export function PageHero({
  kicker,
  title,
  intro,
  breadcrumbs,
  breadcrumbLabel,
  primary,
  secondary,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 hidden h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-gold/25 md:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-20 hidden h-40 w-40 rounded-full border border-gold/15 md:block"
      />
      <span
        aria-hidden="true"
        className="absolute right-10 top-24 hidden h-3 w-3 bg-gold md:block"
      />

      <div className="container-page relative z-10 pb-16 pt-10 sm:pb-20 sm:pt-14">
        <Breadcrumbs items={breadcrumbs} label={breadcrumbLabel} light />

        <p className="kicker mt-9 text-gold-light">{kicker}</p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.2rem,5.4vw,3.6rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-white">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#c9d4ea] sm:text-lg">
          {intro}
        </p>

        {primary || secondary ? (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            {primary ? (
              <Link href={primary.href} className="btn btn-primary">
                {primary.label}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            ) : null}
            {secondary ? (
              <Link href={secondary.href} className="btn btn-outline-light">
                {secondary.label}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>

      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 block h-px bg-gold/25"
      />
    </section>
  );
}
