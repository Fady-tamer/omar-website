export type ProjectCategory =
  | "All"
  | "UI/UX Case Studies"
  | "Front-End Web"
  | "Design Systems";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  categoryLabel: string;
  uxFocus: string;
  description: string;
  caseStudy: {
    challenge: string;
    uxApproach: string;
    engineering: string;
  };
  tags: string[];
  liveUrl: string;
  liveLabel: string;
  accentBg: string;
  mockupUrl: string;
  mockupType: "forma" | "serein" | "baseline" | "objects";
}

export interface SkillGroup {
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  issuerBadge: string;
  title: string;
  issuerPlatform: string;
  issuedDate: string;
  credentialId: string;
  verifyUrl: string;
}

export interface MetricItem {
  value: number;
  suffix: string;
  label: string;
}

export const portfolioData = {
  brand: {
    monogram: "am.",
    name: "Alex Morgan",
    role: "UI/UX DEVELOPER",
    email: "hello@alexmorgan.design",
    resumeUrl: "#contact",
  },
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    availability: "Available for UI/UX & Front-End Roles",
    headline: ["Design-led interfaces.", "Production-ready", "code."],
    subheadline:
      "I’m Alex, a UI/UX developer turning complex problems into intuitive experiences — from the first wireframe to the final commit.",
    primaryCta: "Explore Work",
    secondaryCta: "Download Resume",
    footerLeft: "UI/UX CRAFT.  COMPONENT SYSTEMS.  FRONT-END ENGINEERING.",
    footerRight: "SELECTED WORK & CASE NOTES, 2024—2026",
  },
  about: {
    eyebrow: "01 — ABOUT ME",
    monogramLarge: "a—m",
    portraitTag: "ALEX MORGAN / UI/UX DEVELOPER",
    portraitLabel: "380 × 360 · FRAME 01",
    portraitIndex: "01 /",
    heading: ["A designer’s eye for flow.", "An engineer’s discipline."],
    lead: "I connect the dots between what people need and what technology makes possible.",
    body: "My practice moves from user research and Figma prototypes to accessible, performant front ends. I care just as much about a clear user journey as I do about a clean component API.",
    closing: "Curious by default. Collaborative by nature. Always building.",
    processSteps: [
      "01 Layout & Flow",
      "02 Visual Hierarchy",
      "03 Component UI",
      "04 Production Code",
    ],
    note: "Sample profile and metrics — replace with your own experience.",
    metrics: [
      { value: 4, suffix: "+", label: "Years experience" },
      { value: 20, suffix: "+", label: "Shipped projects" },
      { value: 6, suffix: "", label: "Design systems built" },
    ] as MetricItem[],
  },
  projects: {
    eyebrow: "02 — SELECTED WORK",
    heading: "Interfaces built to be felt.",
    subheading:
      "Click any Case Study to inspect the UX problem, interface decisions, and front-end architecture behind each build.",
    categories: [
      "All",
      "UI/UX Case Studies",
      "Front-End Web",
      "Design Systems",
    ] as ProjectCategory[],
    note: "Concept projects shown for illustration. Add your own case studies and links.",
    items: [
      {
        id: "forma",
        title: "Forma — Finance, made clear",
        category: "UI/UX Case Studies",
        categoryLabel: "UI/UX CASE STUDY",
        uxFocus: "Information Hierarchy & Clarity",
        description:
          "Making everyday money easier to understand with a focused, accessible personal finance dashboard.",
        caseStudy: {
          challenge:
            "Personal finance tools often overwhelm users with dense charts and competing metrics on the first screen.",
          uxApproach:
            "Established a calm 3-tile balance hierarchy paired with high-contrast spending bars and a persistent navigation rail.",
          engineering:
            "Built modular React dashboard cards with accessible keyboard navigation and responsive layout tokens.",
        },
        tags: ["Figma", "User Research", "React"],
        liveUrl: "https://github.com",
        liveLabel: "Live Demo / GitHub",
        accentBg: "#DCE4E9",
        mockupUrl: "forma.app / overview",
        mockupType: "forma",
      },
      {
        id: "serein",
        title: "Serein — Care without friction",
        category: "Front-End Web",
        categoryLabel: "FRONT-END WEB",
        uxFocus: "Accessible Booking Flow",
        description:
          "A calmer way to find care. An accessible booking experience built around people, not paperwork.",
        caseStudy: {
          challenge:
            "Healthcare booking portals frequently bury appointment search behind multi-step forms and jargon.",
          uxApproach:
            "Designed a single-focus specialty & location search bar with clear care categories and WCAG AA contrast.",
          engineering:
            "Implemented with Next.js, TypeScript, and Tailwind CSS for fast page transitions and responsive mobile flows.",
        },
        tags: ["Next.js", "TypeScript", "Tailwind CSS"],
        liveUrl: "https://github.com",
        liveLabel: "Live Demo / GitHub",
        accentBg: "#E6DFD5",
        mockupUrl: "serein.health / find-care",
        mockupType: "serein",
      },
      {
        id: "baseline",
        title: "Baseline — A shared language",
        category: "Design Systems",
        categoryLabel: "DESIGN SYSTEM",
        uxFocus: "Design Tokens & Component API",
        description:
          "From scattered patterns to one scalable system: tokens, components, and clear documentation.",
        caseStudy: {
          challenge:
            "Growing product teams often drift on spacing, button states, and color contrast across different repositories.",
          uxApproach:
            "Unified foundations, interactive states (Default, Hover, Disabled), and usage guidelines in a single reference.",
          engineering:
            "Published token-driven UI primitives documented in Storybook with strict TypeScript props.",
        },
        tags: ["Figma", "Storybook", "Design Tokens"],
        liveUrl: "https://storybook.js.org",
        liveLabel: "Storybook",
        accentBg: "#D8E1EC",
        mockupUrl: "baseline.design / components",
        mockupType: "baseline",
      },
      {
        id: "objects",
        title: "Objects — Less, but better",
        category: "Front-End Web",
        categoryLabel: "FRONT-END WEB",
        uxFocus: "Editorial Storefront & Motion",
        description:
          "An editorial storefront pairing thoughtful discovery with a fast, responsive shopping flow.",
        caseStudy: {
          challenge:
            "E-commerce storefronts often sacrifice editorial storytelling for cluttered promotional banners.",
          uxApproach:
            "Paired generous negative space and editorial typography with an unobtrusive cart and quick collection preview.",
          engineering:
            "Built with React, Next.js, and Framer Motion for fluid layout transitions and 60fps micro-interactions.",
        },
        tags: ["React", "Next.js", "Framer Motion"],
        liveUrl: "https://github.com",
        liveLabel: "Live Demo / GitHub",
        accentBg: "#EFE8DC",
        mockupUrl: "objects.store / collection",
        mockupType: "objects",
      },
    ] as ProjectItem[],
  },
  skills: {
    eyebrow: "03 — SKILLS & TECH STACK",
    heading: "The craft behind the work.",
    groups: [
      {
        index: "01",
        title: "UI/UX Design",
        subtitle: "From understanding people to shaping intuitive experiences.",
        items: [
          "User Research",
          "Wireframing",
          "Interactive Prototyping",
          "Design Systems",
          "Usability Testing",
          "Accessibility (WCAG)",
        ],
      },
      {
        index: "02",
        title: "Front-End Engineering",
        subtitle: "Bringing every detail to life in the browser.",
        items: [
          "HTML5 / CSS3",
          "JavaScript (ES6+)",
          "TypeScript",
          "React / Next.js",
          "Tailwind CSS",
          "Framer Motion",
        ],
      },
      {
        index: "03",
        title: "Tools & Workflow",
        subtitle: "A connected toolkit for better collaboration.",
        items: [
          "Figma / FigJam",
          "Git / GitHub",
          "Storybook",
          "Vercel",
          "Chrome DevTools",
          "Agile Collaboration",
        ],
      },
    ] as SkillGroup[],
  },
  certifications: {
    eyebrow: "04 — CONTINUOUS LEARNING",
    heading: "Always a student.",
    subheading:
      "Building depth. Staying curious. Turning new knowledge into better work.",
    note: "Sample credentials and IDs — replace with your verified achievements and URLs.",
    items: [
      {
        id: "google-ux",
        issuerBadge: "Google",
        title: "UX Design Professional Certificate",
        issuerPlatform: "Google · Coursera",
        issuedDate: "Issued Jun 2025",
        credentialId: "ID: GOOGLE-UX-SAMPLE",
        verifyUrl: "https://www.coursera.org",
      },
      {
        id: "meta-fe",
        issuerBadge: "Meta",
        title: "Front-End Developer Professional Certificate",
        issuerPlatform: "Meta · Coursera",
        issuedDate: "Issued Mar 2025",
        credentialId: "ID: META-FE-SAMPLE",
        verifyUrl: "https://www.coursera.org",
      },
      {
        id: "w3c-a11y",
        issuerBadge: "W3C",
        title: "Web Accessibility Foundations",
        issuerPlatform: "W3C · edX",
        issuedDate: "Issued Nov 2024",
        credentialId: "ID: W3C-A11Y-SAMPLE",
        verifyUrl: "https://www.edx.org",
      },
    ] as CertificationItem[],
  },
  contact: {
    eyebrow: "05 — LET’S CONNECT",
    heading: ["Ready to build", "something great?"],
    subheading:
      "Have a product idea, a role in mind, or just want to say hello? I’d love to hear from you.",
    dropLineLabel: "DROP ME A LINE",
    socialsLabel: "ELSEWHERE",
    formHeading: "Tell me a little about it.",
    projectTypes: [
      "UI/UX Design & Prototyping",
      "Front-End Web Application",
      "Design System Architecture",
      "Full-Time / Contract Role",
      "General Inquiry",
    ],
    socials: [
      { name: "GitHub", href: "https://github.com" },
      { name: "LinkedIn", href: "https://linkedin.com" },
      { name: "Dribbble", href: "https://dribbble.com" },
    ],
    footerLeft: "© 2026 Alex Morgan. Designed with intent.",
    footerRight: "Built with care. From Figma to front end.",
  },
};
