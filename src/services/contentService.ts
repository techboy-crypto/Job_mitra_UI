import {
  BLOG_POSTS,
  CANDIDATE_PACKAGES,
  EMPLOYER_PACKAGES,
  FAQS,
  HELP_TOPICS,
  TESTIMONIALS,
} from "@/data";
import type {
  ApiResult,
  AuthUser,
  BlogPost,
  FaqItem,
  HelpTopic,
  LoginPayload,
  PackagePlan,
  Testimonial,
} from "@/types";

/** Future DRF endpoint: POST /api/v1/auth/login/ */
export async function loginDemoUser(
  payload: LoginPayload
): Promise<ApiResult<AuthUser>> {
  if (!payload.email.includes("@") || payload.password.length < 6) {
    return {
      ok: false,
      error: {
        status: 400,
        code: "VALIDATION_ERROR",
        message: "Please enter a valid email and at least a 6-character password.",
      },
    };
  }

  return {
    ok: true,
    data:
      payload.role === "employer"
        ? {
            id: "demo-employer-1",
            role: "employer",
            name: "Shruti Menon",
            email: payload.email,
            initials: "NP",
            companyName: "NavaPay Technologies",
          }
        : {
            id: "demo-candidate-1",
            role: "candidate",
            name: "Rohan Sharma",
            email: payload.email,
            initials: "RS",
          },
  };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return BLOG_POSTS;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  return BLOG_POSTS.find((p) => p.slug === slug) ?? null;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return TESTIMONIALS;
}

export async function getFaqs(): Promise<FaqItem[]> {
  return FAQS;
}

export async function getHelpTopics(): Promise<HelpTopic[]> {
  return HELP_TOPICS;
}

export async function getPricingPlans(
  audience: "employer" | "candidate"
): Promise<PackagePlan[]> {
  return audience === "employer" ? EMPLOYER_PACKAGES : CANDIDATE_PACKAGES;
}
