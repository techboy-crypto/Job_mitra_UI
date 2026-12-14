import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  showTagline?: boolean;
  darkText?: boolean;
}

export function BrandLogo({
  className,
  showTagline = true,
  darkText = true,
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 shrink-0 group", className)}
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 text-white shadow-md shadow-blue-600/20 transition-transform duration-200 group-hover:scale-105">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 10.5C4 8.567 5.567 7 7.5 7H16.5C18.433 7 20 8.567 20 10.5V17.5C20 19.433 18.433 21 16.5 21H7.5C5.567 21 4 19.433 4 17.5V10.5Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M9 7V5.5C9 4.119 10.119 3 11.5 3H12.5C13.881 3 15 4.119 15 5.5V7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M8.5 14L11 16.5L16 11.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-xl font-extrabold tracking-tight",
            darkText ? "text-slate-900" : "text-white"
          )}
        >
          Job<span className="text-blue-600">Mitra</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]",
              darkText ? "text-slate-400" : "text-slate-300"
            )}
          >
            India&apos;s Career Partner
          </span>
        )}
      </span>
    </Link>
  );
}
