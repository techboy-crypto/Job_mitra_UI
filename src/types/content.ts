export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  tagColor: "blue" | "teal" | "amber";
  publishedDate: string;
  readTime: string;
  authorName: string;
  authorRole: string;
  authorInitials: string;
  excerpt: string;
  content: string[];
  highlights: string[];
  quote: { text: string; author: string };
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  city: string;
  initials: string;
  accentColor: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  group: "Job Seekers" | "Employers & Posting" | "Payments & Billing";
  question: string;
  answer: string;
}

export interface HelpTopic {
  id: string;
  title: string;
  audience: "Job Seekers" | "Employers" | "Account & Safety";
  description: string;
  iconName: string;
  steps: string[];
}
