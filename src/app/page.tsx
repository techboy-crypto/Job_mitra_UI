import type { Metadata } from "next";
import {
  EmployerCtaAndAlertsSection,
  FeaturedAndLatestJobsSection,
  FresherOpportunitiesSection,
  HeroSection,
  LocationsSection,
  PopularCategoriesSection,
  PopularCompaniesSection,
  WhyChooseAndStoriesSection,
} from "@/components/home";
import { Footer, Header } from "@/components/layout";
import {
  getBlogPosts,
  getCategories,
  getCompanies,
  getFeaturedJobs,
  getFresherJobs,
  getIndustries,
  getLatestJobs,
  getLocations,
  getTestimonials,
} from "@/services";

export const metadata: Metadata = {
  title: "JobMitra — India's Trusted Career & Hiring Portal",
  description:
    "Discover verified jobs across Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, and Remote India with transparent INR salary bands and fresher opportunities.",
};

export default async function HomePage() {
  const [
    categories,
    industries,
    featuredJobs,
    latestJobs,
    fresherJobs,
    companiesPage,
    locations,
    testimonials,
    blogPosts,
  ] = await Promise.all([
    getCategories(),
    getIndustries(),
    getFeaturedJobs(6),
    getLatestJobs(18),
    getFresherJobs(4),
    getCompanies({ pageSize: 6 }),
    getLocations(),
    getTestimonials(),
    getBlogPosts(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <PopularCategoriesSection
          categories={categories}
          industries={industries}
        />
        <FeaturedAndLatestJobsSection
          featuredJobs={featuredJobs}
          allLatestJobs={latestJobs}
        />
        <FresherOpportunitiesSection fresherJobs={fresherJobs} />
        <PopularCompaniesSection companies={companiesPage.results} />
        <LocationsSection locations={locations} />
        <WhyChooseAndStoriesSection
          testimonials={testimonials}
          blogPosts={blogPosts}
        />
        <EmployerCtaAndAlertsSection />
      </main>
      <Footer />
    </div>
  );
}
