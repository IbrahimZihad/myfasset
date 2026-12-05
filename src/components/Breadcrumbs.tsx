import Link from "next/link";
import type { BreadcrumbItem } from "@/lib/schema";
import { cn } from "@/lib/utils";

export function Breadcrumbs({
  items,
  label,
  light = false,
}: {
  items: BreadcrumbItem[];
  label: string;
  light?: boolean;
}) {
  return (
    <nav aria-label={label}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {isLast ? (
                <span
                  aria-current="page"
                  className={cn(light ? "text-white/70" : "text-muted")}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "underline-offset-4 transition-colors hover:underline",
                    light
                      ? "text-gold-light hover:text-white"
                      : "text-gold-ink hover:text-heading",
                  )}
                >
                  {item.name}
                </Link>
              )}
              {!isLast ? (
                <span
                  aria-hidden="true"
                  className={cn(light ? "text-white/30" : "text-line")}
                >
                  /
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
