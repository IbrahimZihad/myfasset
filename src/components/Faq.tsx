import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import type { FaqItem } from "@/lib/schema";

interface FaqProps {
  id: string;
  kicker: string;
  title: string;
  intro?: string;
  items: FaqItem[];
}

export function Faq({ id, kicker, title, intro, items }: FaqProps) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="section-pad bg-surface"
    >
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div data-reveal>
            <SectionHeading
              id={`${id}-title`}
              kicker={kicker}
              title={title}
              intro={intro}
            />
          </div>

          <div className="space-y-3">
            {items.map((item, index) => (
              <details
                key={item.question}
                className="card group p-5 sm:p-6"
                data-reveal
                style={{ "--reveal-delay": `${index * 60}ms` } as CSSProperties}
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-base font-bold text-heading marker:hidden sm:text-lg">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-gold-ink transition-transform duration-200 group-open:rotate-45"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
