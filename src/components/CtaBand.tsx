import Link from "next/link";

interface CtaBandProps {
  title: string;
  text: string;
  buttonLabel: string;
  href: string;
}

export function CtaBand({ title, text, buttonLabel, href }: CtaBandProps) {
  return (
    <section className="section-pad pt-0">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-xl bg-navy-deep px-6 py-10 text-white sm:px-10 sm:py-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-gold/25"
          />
          <span
            aria-hidden="true"
            className="absolute right-8 top-8 h-3 w-3 bg-gold"
          />
          <div className="relative max-w-2xl">
            <p className="kicker text-gold-light">MYFASSET</p>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
              {text}
            </p>
            <Link href={href} className="btn btn-primary mt-7">
              {buttonLabel}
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
          </div>
        </div>
      </div>
    </section>
  );
}
