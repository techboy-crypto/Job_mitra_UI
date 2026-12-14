import Link from "next/link";
import {
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Share2,
} from "lucide-react";
import { BrandLogo } from "@/components/ui";

const QUICK_LINKS = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Explore Companies", href: "/companies" },
  { label: "About JobMitra", href: "/about" },
  { label: "FAQs", href: "/faq" },
  { label: "Help & Support", href: "/help" },
  { label: "Contact Us", href: "/contact" },
];

const FUNCTIONAL_AREAS = [
  { label: "Software & Web Development", href: "/jobs?category=Software+%26+Web+Development" },
  { label: "IT & Cloud Infrastructure", href: "/jobs?category=IT+%26+Cloud+Infrastructure" },
  { label: "Product & UI/UX Design", href: "/jobs?category=Product+%26+UI%2FUX+Design" },
  { label: "Data Science & AI", href: "/jobs?category=Data+Science+%26+AI" },
  { label: "Marketing & Growth", href: "/jobs?category=Marketing+%26+Growth" },
  { label: "Finance & FinTech Ops", href: "/jobs?category=Finance+%26+FinTech+Ops" },
  { label: "Fresher Openings", href: "/jobs?fresher=true" },
];

const INDUSTRY_LINKS = [
  { label: "Information Technology & SaaS", href: "/jobs?q=SaaS" },
  { label: "FinTech & Banking", href: "/jobs?q=FinTech" },
  { label: "E-Commerce & D2C", href: "/jobs?q=Commerce" },
  { label: "HealthTech & Pharma", href: "/jobs?q=Health" },
  { label: "EV & Automobile", href: "/jobs?q=Mobility" },
  { label: "Logistics & Supply Chain", href: "/jobs?q=Logistics" },
  { label: "EdTech & Learning", href: "/jobs?q=EdTech" },
];

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo darkText={false} />
            <p className="text-sm leading-relaxed text-slate-400">
              Connecting skilled professionals, campus graduates, and verified
              employers across India&apos;s fastest-growing hubs.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: "Community", icon: <MessageSquare className="h-4 w-4" />, href: "/contact" },
                { label: "Website", icon: <Globe className="h-4 w-4" />, href: "/about" },
                { label: "Share", icon: <Share2 className="h-4 w-4" />, href: "/blog" },
              ].map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 bg-slate-900 text-slate-400 transition-colors hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h5>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Jobs by Category
            </h5>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FUNCTIONAL_AREAS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Jobs by Industry &amp; Contact
            </h5>
            <ul className="mt-4 space-y-2 text-sm">
              {INDUSTRY_LINKS.slice(0, 4).map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>Indiranagar 100ft Road, Bengaluru 560038, India</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <a href="mailto:hello@jobmitra.in" className="hover:text-white">
                  hello@jobmitra.in
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <a href="tel:+918041208900" className="hover:text-white">
                  +91 80 4120 8900
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-900 bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; 2026 JobMitra Careers Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/pricing" className="hover:text-slate-300">
              Hiring Plans
            </Link>
            <Link href="/faq" className="hover:text-slate-300">
              Privacy &amp; Safety
            </Link>
            <Link href="/contact" className="hover:text-slate-300">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
