import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge, type BadgeVariant } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  breadcrumbs?: BreadcrumbItem[];
  eyebrow?: string;
  eyebrowVariant?: BadgeVariant;
  title: string;
  highlight?: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
}

export function PageHero({
  breadcrumbs,
  eyebrow,
  eyebrowVariant = "blue",
  title,
  highlight,
  subtitle,
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "bg-listing-hero border-b border-blue-100/80 py-10 sm:py-14",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-600"
          >
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label + idx}>
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" />}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-blue-600"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-slate-900">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="max-w-3xl">
          {eyebrow && (
            <Badge variant={eyebrowVariant} className="mb-3">
              {eyebrow}
            </Badge>
          )}
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {title}{" "}
            {highlight && <span className="text-blue-600">{highlight}</span>}
          </h1>
          {subtitle && (
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {subtitle}
            </p>
          )}
        </div>

        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}
