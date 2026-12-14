import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import { Footer, Header } from "@/components/layout";
import { ContactFormClient, PageHero } from "@/components/shared";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact JobMitra Support | Bengaluru & Pan-India",
  description:
    "Reach JobMitra for job seeker assistance, employer verification, GST billing queries, or reporting suspicious listings.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Contact Us" },
          ]}
          eyebrow="We're Here to Help"
          title="Get in Touch With"
          highlight="JobMitra"
          subtitle="Connect with our candidate support team, employer onboarding specialists, or trust & safety desk."
        />

        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Contact Information Sidebar */}
              <div className="space-y-5 lg:col-span-5">
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
                  <h2 className="font-heading text-lg font-bold text-slate-900">
                    Bengaluru Flagship Office
                  </h2>
                  <div className="mt-4 space-y-3.5 text-sm text-slate-600">
                    <p className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>
                        JobMitra Careers Pvt. Ltd., 100 Feet Road, Indiranagar,
                        Bengaluru, Karnataka 560038
                      </span>
                    </p>
                    <p className="flex items-center gap-3">
                      <Mail className="h-4 w-4 shrink-0 text-blue-600" />
                      <a
                        href="mailto:hello@jobmitra.in"
                        className="font-semibold text-slate-900 hover:text-blue-600"
                      >
                        hello@jobmitra.in
                      </a>
                    </p>
                    <p className="flex items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-blue-600" />
                      <a
                        href="tel:+918041208900"
                        className="font-semibold text-slate-900 hover:text-blue-600"
                      >
                        +91 80 4120 8900
                      </a>
                    </p>
                    <p className="flex items-center gap-3">
                      <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                      <span>Mon – Sat · 9:30 AM – 6:30 PM IST</span>
                    </p>
                  </div>
                </div>

                <div className="rounded-3xl border border-amber-200/80 bg-amber-50/75 p-6 shadow-card">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                    <div>
                      <h3 className="font-heading text-base font-bold text-amber-950">
                        Report Fraudulent Job Offers
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-amber-900">
                        Employers on JobMitra are strictly prohibited from
                        collecting security deposits or interview fees. Mention the
                        Job Code (e.g., JM-2401) in the form to flag any issue.
                      </p>
                      <div className="mt-3">
                        <ButtonLink href="/faq" variant="outline" size="sm" pill>
                          Read Safety FAQs
                        </ButtonLink>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Contact Form */}
              <div className="lg:col-span-7">
                <ContactFormClient />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
