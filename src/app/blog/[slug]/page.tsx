import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, Clock, Quote } from "lucide-react";
import { Footer, Header } from "@/components/layout";
import { Badge, ButtonLink, CompanyAvatar } from "@/components/ui";
import { BLOG_POSTS } from "@/data";
import { getBlogPostBySlug } from "@/services";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found | JobMitra" };
  return {
    title: `${post.title} | JobMitra Blog`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);
  const tagVariant =
    post.tagColor === "teal"
      ? "emerald"
      : post.tagColor === "amber"
        ? "amber"
        : "blue";

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header />
      <main className="flex-1">
        <section className="bg-listing-hero border-b border-blue-100/80 py-10 sm:py-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600"
            >
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-blue-600">
                Career Blog
              </Link>
              <span>/</span>
              <span className="truncate font-semibold text-slate-900">
                {post.category}
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <Badge variant={tagVariant}>{post.category}</Badge>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <Calendar className="h-3.5 w-3.5 text-blue-600" />
                {post.publishedDate}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <Clock className="h-3.5 w-3.5 text-emerald-600" />
                {post.readTime}
              </span>
            </div>

            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {post.excerpt}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <CompanyAvatar
                initials={post.authorInitials}
                color="#2563eb"
                size="md"
              />
              <div>
                <p className="font-heading text-sm font-bold text-slate-900">
                  {post.authorName}
                </p>
                <p className="text-xs text-slate-500">{post.authorRole}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Article Body */}
              <article className="space-y-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8 lg:col-span-8">
                <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {post.content.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                {/* Key Takeaways */}
                <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/55 p-5 sm:p-6">
                  <h2 className="font-heading text-base font-bold text-slate-900">
                    Key Action Takeaways
                  </h2>
                  <ul className="mt-3 space-y-2.5">
                    {post.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pull Quote */}
                <blockquote className="rounded-2xl border-l-4 border-blue-600 bg-blue-50/50 p-5">
                  <Quote className="h-5 w-5 text-blue-500" />
                  <p className="mt-2 font-heading text-base font-bold leading-relaxed text-slate-900">
                    &ldquo;{post.quote.text}&rdquo;
                  </p>
                  <footer className="mt-2 text-xs font-semibold text-slate-500">
                    — {post.quote.author}
                  </footer>
                </blockquote>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="slate">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                  <ButtonLink href="/blog" variant="outline" size="sm" pill>
                    <ArrowLeft className="h-3.5 w-3.5" />
                    All Articles
                  </ButtonLink>
                </div>
              </article>

              {/* Sidebar */}
              <aside className="space-y-6 lg:col-span-4">
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
                  <h3 className="font-heading text-base font-bold text-slate-900">
                    Put These Insights to Work
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Update your ATS resume or browse verified roles with transparent
                    INR compensation.
                  </p>
                  <div className="mt-4 flex flex-col gap-2.5">
                    <ButtonLink href="/jobs" variant="primary" fullWidth pill>
                      Explore Open Jobs
                    </ButtonLink>
                    <ButtonLink
                      href="/candidate/resume/builder"
                      variant="outline"
                      fullWidth
                      pill
                    >
                      Open Resume Builder
                    </ButtonLink>
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card">
                  <h3 className="font-heading text-base font-bold text-slate-900">
                    More Career Guides
                  </h3>
                  <div className="mt-4 space-y-4">
                    {related.map((item) => (
                      <Link
                        key={item.id}
                        href={`/blog/${item.slug}`}
                        className="block border-b border-slate-100 pb-3 last:border-b-0 last:pb-0 group"
                      >
                        <p className="text-[11px] font-bold text-blue-600">
                          {item.category} · {item.readTime}
                        </p>
                        <p className="mt-1 font-heading text-sm font-bold text-slate-900 group-hover:text-blue-600">
                          {item.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
