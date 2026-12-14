import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  GraduationCap,
  IndianRupee,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { Badge, ButtonLink, CompanyAvatar, SectionHeader } from "@/components/ui";
import type { BlogPost, Testimonial } from "@/types";

interface WhyChooseAndStoriesSectionProps {
  testimonials: Testimonial[];
  blogPosts: BlogPost[];
}

const VALUE_PILLARS = [
  {
    title: "Verified Indian Employers",
    description:
      "Every company profile undergoes domain verification so candidates avoid spam postings and bogus consultancy traps.",
    icon: ShieldCheck,
    accent: "bg-blue-50 text-blue-600",
  },
  {
    title: "Upfront INR Salary Bands",
    description:
      "Compare opportunities confidently with transparent LPA CTC ranges and monthly internship stipends before you apply.",
    icon: IndianRupee,
    accent: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Dedicated Fresher Track",
    description:
      "Built-in ATS resume builder, fresher-only search toggles, and paid PPO internships tailored for Indian graduates.",
    icon: GraduationCap,
    accent: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Fast Interview Workflows",
    description:
      "Track shortlist updates, scheduled interview links, and direct recruiter messages seamlessly inside your dashboard.",
    icon: CalendarCheck,
    accent: "bg-amber-50 text-amber-600",
  },
];

export function WhyChooseAndStoriesSection({
  testimonials,
  blogPosts,
}: WhyChooseAndStoriesSectionProps) {
  return (
    <>
      {/* Why Choose JobMitra + Success Stories */}
      <section className="border-t border-slate-100 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            eyebrow="Built for Indian Careers"
            title="Why Choose"
            highlight="JobMitra"
            subtitle="Designed from the ground up to give both job seekers and hiring managers speed, clarity, and mutual trust."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200"
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${pillar.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-bold text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Success Stories */}
          <div className="mt-16 border-t border-slate-100 pt-14">
            <SectionHeader
              eyebrow="Community Voices"
              eyebrowVariant="emerald"
              title="Trusted by Candidates &"
              highlight="Hiring Leaders"
              subtitle="Hear how engineers, designers, freshers, and TA leads use JobMitra across India."
              action={
                <ButtonLink href="/about" variant="outline" size="sm" pill>
                  About JobMitra
                  <ArrowRight className="h-3.5 w-3.5" />
                </ButtonLink>
              }
            />

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {testimonials.slice(0, 4).map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/75 bg-slate-50/70 p-6 shadow-xs"
                >
                  <div>
                    <Quote className="h-6 w-6 text-blue-500/50" />
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-slate-200/70 pt-4">
                    <CompanyAvatar
                      initials={item.initials}
                      color={item.accentColor}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-heading text-sm font-bold text-slate-900">
                        {item.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {item.role} · {item.company} ({item.city})
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Career Insights & Blog Guides */}
      <section className="border-t border-slate-100 bg-slate-50/75 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Career Playbooks"
            title="Guides &"
            highlight="Hiring Insights"
            subtitle="Practical salary breakdowns, fresher resume strategies, and interview playbooks curated for India's job market."
            action={
              <ButtonLink href="/blog" variant="outline" size="sm" pill>
                Read All Guides
                <ArrowRight className="h-3.5 w-3.5" />
              </ButtonLink>
            }
          />

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <article
                key={post.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant={
                        post.tagColor === "teal"
                          ? "emerald"
                          : post.tagColor === "amber"
                            ? "amber"
                            : "blue"
                      }
                    >
                      {post.category}
                    </Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-heading text-base font-bold leading-snug text-slate-900">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="transition-colors hover:text-blue-600"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">
                    {post.authorName}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-bold text-blue-600 hover:text-blue-700"
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
