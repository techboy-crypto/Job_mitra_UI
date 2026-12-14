import { Briefcase, Building2, Compass, Home } from "lucide-react";
import { Footer, Header } from "@/components/layout";
import { SearchBar } from "@/components/search";
import { Badge, ButtonLink } from "@/components/ui";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="bg-hero-gradient flex flex-1 items-center py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Badge variant="blue">404 · Page Not Found</Badge>

          <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            We Couldn&apos;t Find That{" "}
            <span className="text-blue-600">JobMitra Page</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            The listing, company profile, or link you followed may have moved or
            been archived. Search thousands of verified Indian roles directly below.
          </p>

          <div className="mx-auto mt-8 max-w-3xl text-left">
            <SearchBar />
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/" variant="primary" pill>
              <Home className="h-4 w-4" />
              Back to Homepage
            </ButtonLink>
            <ButtonLink href="/jobs" variant="emerald" pill>
              <Briefcase className="h-4 w-4" />
              Browse Jobs
            </ButtonLink>
            <ButtonLink href="/companies" variant="outline" pill>
              <Building2 className="h-4 w-4" />
              Explore Companies
            </ButtonLink>
            <ButtonLink href="/help" variant="secondary" pill>
              <Compass className="h-4 w-4" />
              Help &amp; Support
            </ButtonLink>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
