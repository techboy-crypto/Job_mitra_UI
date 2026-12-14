import type { BlogPost, FaqItem, HelpTopic, Testimonial } from "@/types";

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    slug: "cracking-product-engineering-interviews-india-2026",
    title: "How Indian Product Startups Evaluate System Design & Craft in 2026",
    category: "Engineering Careers",
    tagColor: "blue",
    publishedDate: "18 Nov 2026",
    readTime: "7 min read",
    authorName: "Raghavendra Rao",
    authorRole: "Principal Architect, NavaPay",
    authorInitials: "RR",
    excerpt:
      "Hiring panels across Bengaluru and Hyderabad have shifted from rote LeetCode drills to practical debugging, API ergonomics, and clear trade-off discussions.",
    content: [
      "Over the last two years, engineering hiring across Indian product startups and Global Capability Centres (GCCs) has evolved noticeably. Instead of relying exclusively on trick algorithmic puzzles, hiring managers now prioritize how candidates reason about real production systems.",
      "During technical rounds, expect a 45-minute machine coding or live pairing session focused on clean component boundaries, edge-case handling, and readable TypeScript or Python code. Interviewers want to see how you structure state, handle API failures, and keep modules testable.",
      "Equally critical is communication: explaining why you chose pagination over infinite scroll, or how you would isolate database queries under load, signals seniority far better than memorizing buzzwords.",
    ],
    highlights: [
      "Prepare 2 real production case studies highlighting measurable latency or conversion improvements.",
      "Practice building small full-stack workflows cleanly without over-engineering abstractions.",
      "Walk through error states, accessibility, and monitoring right alongside the happy path.",
    ],
    quote: {
      text: "The strongest candidates treat an interview like a collaborative design review with future teammates rather than a solo exam.",
      author: "Raghavendra Rao",
    },
    tags: ["System Design", "Interviews", "Bengaluru Tech", "Career Advice"],
  },
  {
    id: "blog-2",
    slug: "fresher-resume-playbook-tier-2-campus-grads",
    title: "The Fresher Resume Playbook: Standing Out Without Prior Experience",
    category: "Fresher Guide",
    tagColor: "teal",
    publishedDate: "12 Nov 2026",
    readTime: "5 min read",
    authorName: "Nandini Kulkarni",
    authorRole: "Campus Hiring Lead",
    authorInitials: "NK",
    excerpt:
      "Recruiters spend less than 15 seconds on an entry-level CV. Here is how deployed projects, clean ATS formatting, and crisp bullet points get you shortlisted.",
    content: [
      "Every placement season, thousands of capable graduates get filtered out not because they lack potential, but because their resumes bury meaningful projects beneath multi-column graphics and generic career objectives.",
      "Keep your fresher resume to one crisp page using single-column layout, clear section headings, and live links to deployed demos or GitHub repositories. Lead each project with what problem it solves, your exact tech stack, and one concrete outcome.",
      "Finally, customize your top 6 skills to match the job description—whether it is React and TypeScript, Python and Django REST, or SQL and Power BI.",
    ],
    highlights: [
      "Replace 'Hardworking team player' objectives with a 2-line skills and domain summary.",
      "List 2–3 original projects with live URLs instead of 6 cloned tutorials.",
      "Proofread dates, CGPA/percentage accuracy, and email/LinkedIn links carefully.",
    ],
    quote: {
      text: "One well-documented project you built and deployed yourself beats ten buzzwords listed at the top of a CV.",
      author: "Nandini Kulkarni",
    },
    tags: ["Freshers", "Resume Tips", "Campus Placement", "ATS"],
  },
  {
    id: "blog-3",
    slug: "navigating-ctc-esops-and-in-hand-salary-offers",
    title: "Decoding CTC, Variable Pay & ESOPs Before Accepting Your Next Offer",
    category: "Compensation",
    tagColor: "amber",
    publishedDate: "05 Nov 2026",
    readTime: "6 min read",
    authorName: "Vikramaditya Sen",
    authorRole: "People & Rewards Advisor",
    authorInitials: "VS",
    excerpt:
      "Understanding the difference between headline CTC, fixed base pay, PF deductions, performance bonus, and vesting schedules across Indian tech offers.",
    content: [
      "A headline ₹20 LPA package can mean very different monthly take-home salaries depending on how fixed base, variable bonus, gratuity, and ESOPs are structured.",
      "Always ask your recruiter for a transparent salary breakup sheet showing monthly gross, employer PF contribution, retention bonus cliffs, and vesting cadence for stock options (typically 4 years with a 1-year cliff).",
      "Comparing offers on fixed annual base plus guaranteed cash components prevents surprises during your first salary credit.",
    ],
    highlights: [
      "Compare offers primarily on Fixed Annual Base rather than multi-year ESOP projections.",
      "Verify variable payout metrics and whether relocation or joining bonuses have clawback periods.",
      "Check health insurance coverage limits for parents alongside statutory benefits.",
    ],
    quote: {
      text: "Clarity at the offer table builds long-term trust between candidates and hiring leaders.",
      author: "Vikramaditya Sen",
    },
    tags: ["Salary Negotiation", "CTC Breakup", "ESOPs", "Offers"],
  },
  {
    id: "blog-4",
    slug: "structuring-candidate-experience-high-growth-teams",
    title: "How High-Growth Hiring Teams Cut Time-to-Offer to Under 14 Days",
    category: "For Employers",
    tagColor: "blue",
    publishedDate: "28 Oct 2026",
    readTime: "8 min read",
    authorName: "Aditi Deshpande",
    authorRole: "VP Talent, BharatCloud",
    authorInitials: "AD",
    excerpt:
      "Structured scorecards, async screening rubrics, and proactive candidate updates help top employers close offers before competing loops finish.",
    content: [
      "Top engineering and product talent in India rarely stays on the market past three weeks. Yet many organizations lose shortlisted applicants to slow feedback loops between hiring managers and panelists.",
      "By defining a clear 3-stage scorecard before opening a requisition—and committing to 48-hour SLA updates after every round—teams dramatically boost offer acceptance rates.",
    ],
    highlights: [
      "Define non-negotiable role competencies before screening resumes.",
      "Share interview expectations and prep notes 48 hours ahead of every technical round.",
      "Use calibrated feedback templates so debrief decisions happen the same day.",
    ],
    quote: {
      text: "Speed and empathy in recruiting are the strongest employer-brand advantage you can build.",
      author: "Aditi Deshpande",
    },
    tags: ["Hiring Strategy", "Employer Brand", "Recruiting Ops"],
  },
  {
    id: "blog-5",
    slug: "remote-hybrid-work-trends-indian-cities-2026",
    title: "Beyond Metros: How Tier-2 Talent Hubs Are Shaping Hybrid Hiring",
    category: "Workplace Trends",
    tagColor: "teal",
    publishedDate: "19 Oct 2026",
    readTime: "6 min read",
    authorName: "Saurabh Joshi",
    authorRole: "Workplace Research Lead",
    authorInitials: "SJ",
    excerpt:
      "Cities like Jaipur, Kochi, Indore, Chandigarh, and Coimbatore are emerging as steady pipelines for remote-first engineering and design squads.",
    content: [
      "While Bengaluru, Mumbai, Delhi NCR, and Hyderabad continue to anchor flagship studios, progressive companies are tapping exceptional engineering and operations talent across emerging Indian cities.",
      "Clear async documentation, reliable home-office stipends, and purposeful quarterly team offsites allow distributed squads to match in-office velocity without forcing relocation.",
    ],
    highlights: [
      "Specify timezone overlap and travel expectations clearly on every remote job listing.",
      "Support local coworking passes for distributed teammates in Tier-2 hubs.",
    ],
    quote: {
      text: "Great careers shouldn't depend solely on moving to three expensive pincodes.",
      author: "Saurabh Joshi",
    },
    tags: ["Remote Work", "Tier-2 Cities", "Future of Work"],
  },
  {
    id: "blog-6",
    slug: "portfolio-case-studies-that-win-product-design-roles",
    title: "Crafting Product Design Case Studies Hiring Managers Actually Read",
    category: "Design Careers",
    tagColor: "amber",
    publishedDate: "09 Oct 2026",
    readTime: "5 min read",
    authorName: "Meera Nair",
    authorRole: "Design Director, IndusAI",
    authorInitials: "MN",
    excerpt:
      "Skip 20 slides of generic sticky-note personas—lead with the user friction, messy constraints, discarded iterations, and final business impact.",
    content: [
      "Design leads reviewing 50+ portfolios want to understand how you think under real business constraints, not just see polished Dribbble shots.",
      "Open each case study with a crisp 30-second executive summary covering the problem, your exact ownership, key trade-offs, and post-launch metrics.",
    ],
    highlights: [
      "Show 1 or 2 ideas you explored and rejected—and explain why.",
      "Demonstrate mobile responsiveness, accessibility states, and edge cases.",
    ],
    quote: {
      text: "Show the decision-making behind the pixels, and you will stand out immediately.",
      author: "Meera Nair",
    },
    tags: ["UI/UX Design", "Portfolio", "Product Thinking"],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Ananya Iyer",
    role: "Senior Product Designer",
    company: "NavaPay Technologies",
    city: "Bengaluru",
    initials: "AI",
    accentColor: "#2563eb",
    quote:
      "JobMitra made my job switch effortless. Verified salary bands, direct recruiter messages, and one-click resume versions helped me land two offers within three weeks.",
  },
  {
    id: "test-2",
    name: "Siddharth Kulkarni",
    role: "Head of Talent Acquisition",
    company: "BharatCloud Systems",
    city: "Hyderabad",
    initials: "SK",
    accentColor: "#16a34a",
    quote:
      "We hired 14 full-stack and DevOps engineers last quarter through JobMitra. The structured applicant filters and interview pipeline cut our screening time in half.",
  },
  {
    id: "test-3",
    name: "Priya Deshmukh",
    role: "Associate Software Engineer",
    company: "ZestScale SaaS",
    city: "Chennai",
    initials: "PD",
    accentColor: "#7c3aed",
    quote:
      "As a 2025 B.Tech graduate, finding genuine fresher openings was tough until I used JobMitra's Fresher track and ATS Resume Builder. I got shortlisted in just 6 days!",
  },
  {
    id: "test-4",
    name: "Karan Malhotra",
    role: "Co-founder & CTO",
    company: "IndusAI Studio",
    city: "Bengaluru",
    initials: "KM",
    accentColor: "#0ea5e9",
    quote:
      "Unlike noisy job boards, every candidate profile on JobMitra includes verified experience timelines and clear notice period filters tailored for Indian hiring.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    group: "Job Seekers",
    question: "Is JobMitra free for job seekers and freshers?",
    answer:
      "Yes! Searching jobs, creating your profile, building an ATS-friendly resume, saving roles, and applying to unlimited openings are 100% free. Optional Pro upgrades add extra profile spotlighting and mentor resume reviews.",
  },
  {
    id: "faq-2",
    group: "Job Seekers",
    question: "How do I create an ATS-ready resume on JobMitra?",
    answer:
      "Navigate to Candidate Dashboard → Build Resume. Add your experience, education, projects, skills, and languages, or upload an existing PDF/DOCX CV and choose a default version for instant applications.",
  },
  {
    id: "faq-3",
    group: "Job Seekers",
    question: "How can I filter specifically for Fresher or Remote jobs in India?",
    answer:
      "On the Browse Jobs page, toggle the 'Fresher Friendly (0-1 yrs)' filter or select 'Remote' under Work Mode, or pick Remote (Pan-India) from the Locations directory.",
  },
  {
    id: "faq-4",
    group: "Job Seekers",
    question: "Can I hide my profile from my current employer?",
    answer:
      "Yes. Inside My Profile → Visibility Controls, you can toggle recruiter search visibility, public share links, and search engine indexing independently at any time.",
  },
  {
    id: "faq-5",
    group: "Employers & Posting",
    question: "How quickly does a newly posted job go live?",
    answer:
      "Verified employers can publish roles immediately from the Employer Dashboard → Post a Job form. Jobs appear in search results and trigger matching candidate alerts within minutes.",
  },
  {
    id: "faq-6",
    group: "Employers & Posting",
    question: "How do we manage shortlisted, rejected, and interview candidates?",
    answer:
      "Your Employer Dashboard includes dedicated Applicants Listing, Shortlisted Candidates, Rejected Candidates, and Interview Management views so your recruiting panel stays aligned.",
  },
  {
    id: "faq-7",
    group: "Employers & Posting",
    question: "Do you support external ATS career links as well as quick apply?",
    answer:
      "Yes. When posting a job, you can enable JobMitra Quick Apply, route applicants to your own ATS URL, or receive applications directly via email.",
  },
  {
    id: "faq-8",
    group: "Payments & Billing",
    question: "What payment methods and GST invoices do you support?",
    answer:
      "We support UPI, NetBanking, corporate credit/debit cards, and annual invoice billing with GST-compliant tax invoices downloadable from Payment History.",
  },
  {
    id: "faq-9",
    group: "Payments & Billing",
    question: "Can we switch or cancel our hiring plan anytime?",
    answer:
      "Yes, plans can be upgraded, downgraded, or switched between monthly and annual billing directly from your dashboard settings with zero lock-in.",
  },
];

export const HELP_TOPICS: HelpTopic[] = [
  {
    id: "help-1",
    title: "Getting Started as a Job Seeker",
    audience: "Job Seekers",
    description: "Set up your profile, upload or build your CV, and get matched with verified roles.",
    iconName: "UserCheck",
    steps: [
      "Create your candidate account and complete your headline, city, and notice period.",
      "Build your interactive resume or upload a PDF CV under Resume Upload.",
      "Set custom Job Alerts for your preferred Indian cities and LPA salary range.",
    ],
  },
  {
    id: "help-2",
    title: "Tracking Applications & Interviews",
    audience: "Job Seekers",
    description: "Monitor recruiter status updates, interview rounds, and direct messages.",
    iconName: "CalendarCheck",
    steps: [
      "Open Applied Jobs in your dashboard to see live stage updates from Under Review to Offer.",
      "Check Interview Schedule for Google Meet/Zoom links, panelist details, and prep checklists.",
      "Use Messages to reply directly to hiring teams without leaving JobMitra.",
    ],
  },
  {
    id: "help-3",
    title: "Hiring & Posting Jobs for Employers",
    audience: "Employers",
    description: "Publish clear job descriptions, screen applicants, and coordinate interview panels.",
    iconName: "Briefcase",
    steps: [
      "Complete your verified Company Profile with office hubs, benefits, and culture highlights.",
      "Use Post a Job to specify LPA compensation, work mode, and must-have skills.",
      "Review incoming resumes in Applicants Listing and move top talent to Shortlisted or Interview.",
    ],
  },
  {
    id: "help-4",
    title: "Account Security & Job Scam Prevention",
    audience: "Account & Safety",
    description: "How JobMitra verifies employers and keeps candidates safe from fraudulent offers.",
    iconName: "ShieldCheck",
    steps: [
      "Genuine employers on JobMitra never ask job seekers for registration or security fees.",
      "Look for the blue Verified Employer badge on company cards and job details.",
      "Report suspicious postings immediately via Contact Us or support@jobmitra.in.",
    ],
  },
];
