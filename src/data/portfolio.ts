export type ProjectCategory =
  | "All"
  | "UI/UX Design"
  | "AI & Machine Learning"
  | "CS & AI-Assisted Dev";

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
  mockupType: "figma-uiux" | "iti-aiml" | "ai-prompt" | "cpp-oop";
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
    monogram: "oi.",
    name: "Omar Ibrahim",
    role: "UI/UX DESIGNER & AI ENTHUSIAST",
    email: "keomariiipor@gmail.com",
    phone: "01289409918",
    location: "Cairo, Egypt",
    resumeUrl: "/Omar_Ibrahim_CV.pdf",
  },
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    availability: "CS Student · UI/UX Designer & Certified AI Ambassador · Cairo",
    headline: ["User-centered design.", "AI-assisted", "engineering."],
    subheadline:
      "I’m Omar Ibrahim Elsayed, a second-year Computer Science student at Modern Academy, Cairo, combining a 75-hour UI/UX Design Diploma in Figma with ITI AI & Machine Learning foundations and AI-assisted development.",
    primaryCta: "Explore Work",
    secondaryCta: "Download CV",
    footerLeft: "UI/UX DESIGN (FIGMA).  AI & ML FOUNDATIONS.  CAIRO, EGYPT.",
    footerRight: "TRAINING, CASE STUDIES & CERTIFICATIONS, 2026",
  },
  about: {
    eyebrow: "01 — ABOUT ME",
    monogramLarge: "o—i",
    portraitTag: "OMAR IBRAHIM / UI/UX & AI",
    portraitLabel: "CAIRO, EGYPT",
    portraitIndex: "01 /",
    heading: ["User-centered design.", "Continuous self-learning."],
    lead: "Second-year Computer Science student at Modern Academy (2024–Present) passionate about UI/UX design, Artificial Intelligence, and building impactful technology.",
    body: "With a 75-hour UI/UX Design Diploma from Instant Software Solutions, a 90-hour AI & Machine Learning Level 1 foundation from ITI, and certification from the MCIT & NTI AI Ambassadors Program, I bridge Figma wireframing and prototyping with Python, C++, OOP, and AI-assisted development.",
    closing:
      "Seeking a hands-on student internship to apply user-centered design and AI-assisted development to innovative real-world products.",
    processSteps: [
      "01 Wireframing",
      "02 Figma Prototyping",
      "03 AI-Assisted Dev",
      "04 Continuous Learning",
    ],
    note: "B.Sc. Computer Science (2nd Year) · Modern Academy, Cairo · Arabic (Native) & English (Very Good)",
    metrics: [
      { value: 75, suffix: "h", label: "UI/UX Design Diploma (Instant)" },
      { value: 90, suffix: "h", label: "AI & ML Foundations (ITI)" },
      { value: 3, suffix: "", label: "Certified AI & UI/UX Programs" },
    ] as MetricItem[],
  },
  projects: {
    eyebrow: "02 — PRACTICAL WORK & CASE STUDIES",
    heading: "Design craft meets AI foundations.",
    subheading:
      "Click any Case Study to inspect the problem, UI/UX process, and technical execution from my diplomas and hands-on training.",
    categories: [
      "All",
      "UI/UX Design",
      "AI & Machine Learning",
      "CS & AI-Assisted Dev",
    ] as ProjectCategory[],
    note: "Hands-on coursework, diploma deliverables, and practical training projects (2024–2026).",
    items: [
      {
        id: "figma-uiux",
        title: "End-to-End Product Interface — UI/UX Diploma",
        category: "UI/UX Design",
        categoryLabel: "UI/UX DESIGN · 75H DIPLOMA",
        uxFocus: "Wireframing & Interactive Prototyping",
        description:
          "Completed a 75-hour UI/UX Design Diploma at Instant Software Solutions, mastering user-centered flows, wireframes, and high-fidelity Figma prototypes.",
        caseStudy: {
          challenge:
            "Translating complex user requirements into intuitive, clutter-free digital interfaces with clear visual hierarchy.",
          uxApproach:
            "Started with low-fidelity wireframes to validate navigation flows, then built reusable Figma components and interactive prototypes.",
          engineering:
            "Applied structured spacing tokens, accessible contrast, and developer-ready handoff specs in Figma.",
        },
        tags: ["Figma", "Wireframing", "Prototyping", "Visual Design"],
        liveUrl: "#contact",
        liveLabel: "Request Walkthrough",
        accentBg: "#DCE4E9",
        mockupUrl: "figma.com / ui-ux-diploma",
        mockupType: "figma-uiux",
      },
      {
        id: "iti-aiml",
        title: "Practical ML Pipeline — ITI AI & ML Level 1",
        category: "AI & Machine Learning",
        categoryLabel: "AI & MACHINE LEARNING · 90H",
        uxFocus: "Data Exploration & Model Evaluation",
        description:
          "Hands-on practical project from the 90-hour ITI AI & Machine Learning Foundations program covering data preparation, neural networks, and deep learning in Python.",
        caseStudy: {
          challenge:
            "Preparing raw datasets for reliable machine learning and neural network training without data leakage or noise.",
          uxApproach:
            "Structured clear exploratory data analysis summaries and visual model evaluation metrics for transparent interpretation.",
          engineering:
            "Implemented data preprocessing, probability/linear algebra foundations, and ML/deep learning models in Python.",
        },
        tags: ["Python", "Machine Learning", "Neural Networks", "Data Prep"],
        liveUrl: "#contact",
        liveLabel: "Discuss Project",
        accentBg: "#E6DFD5",
        mockupUrl: "iti.gov.eg / ai-ml-project",
        mockupType: "iti-aiml",
      },
      {
        id: "ai-prompt",
        title: "AI-Assisted Interface & Code Optimization",
        category: "CS & AI-Assisted Dev",
        categoryLabel: "AI-ASSISTED DEVELOPMENT",
        uxFocus: "Prompt Engineering & Rapid Iteration",
        description:
          "Leveraging Claude and modern AI-assisted development workflows to accelerate prototyping, refactor code cleanly, and solve complex engineering problems.",
        caseStudy: {
          challenge:
            "Bridging the gap between visual UI concepts and clean, maintainable front-end implementation under tight timelines.",
          uxApproach:
            "Combined Figma layout specifications with structured prompt engineering to iterate rapidly on responsive UI states.",
          engineering:
            "Applied AI-assisted debugging, code optimization, and systematic problem-solving in VS Code.",
        },
        tags: ["Claude AI", "Prompt Engineering", "VS Code", "UI Craft"],
        liveUrl: "#contact",
        liveLabel: "Collaborate",
        accentBg: "#D8E1EC",
        mockupUrl: "workflow / ai-assisted-dev",
        mockupType: "ai-prompt",
      },
      {
        id: "cpp-oop",
        title: "Object-Oriented Systems — CS Foundations",
        category: "CS & AI-Assisted Dev",
        categoryLabel: "COMPUTER SCIENCE · OOP",
        uxFocus: "Structured Logic & Clean Architecture",
        description:
          "Core Computer Science coursework at Modern Academy applying C++, Python, and Object-Oriented Programming principles to modular software design.",
        caseStudy: {
          challenge:
            "Designing maintainable programs that scale cleanly without tight coupling or duplicated logic.",
          uxApproach:
            "Focused on clear input/output flows and predictable user-facing CLI/application behavior.",
          engineering:
            "Built class hierarchies using encapsulation, inheritance, and polymorphism in C++ and Python.",
        },
        tags: ["C++", "Python", "OOP", "Problem Solving"],
        liveUrl: "#contact",
        liveLabel: "Get in Touch",
        accentBg: "#EFE8DC",
        mockupUrl: "modern-academy / cs-oop",
        mockupType: "cpp-oop",
      },
    ] as ProjectItem[],
  },
  skills: {
    eyebrow: "03 — SKILLS & CAPABILITIES",
    heading: "The craft behind the work.",
    groups: [
      {
        index: "01",
        title: "UI/UX & Visual Design",
        subtitle: "User-centered interfaces crafted from wireframe to prototype.",
        items: [
          "UI/UX Design (Figma)",
          "Wireframing",
          "Interactive Prototyping",
          "Visual Design & Hierarchy",
          "User-Centered Design",
          "Presentation & Storytelling",
        ],
      },
      {
        index: "02",
        title: "Programming & AI / ML",
        subtitle: "Strong CS foundations paired with AI & Python skills.",
        items: [
          "Python (AI & Data Work)",
          "C++ & Object-Oriented (OOP)",
          "Machine Learning Foundations",
          "Neural Networks & Deep Learning",
          "Data Prep & Exploration",
          "AI-Assisted Dev (Claude)",
        ],
      },
      {
        index: "03",
        title: "Tools & Soft Skills",
        subtitle: "Reliable collaboration, organization, and communication.",
        items: [
          "VS Code",
          "Microsoft Office (Word & Excel)",
          "Communication & Teamwork",
          "Leadership & Responsibility",
          "Time Management & Work Ethic",
          "Arabic (Native) · English",
        ],
      },
    ] as SkillGroup[],
  },
  certifications: {
    eyebrow: "04 — CERTIFICATIONS & TRAINING",
    heading: "Always a student.",
    subheading:
      "Verified diplomas and foundational programs in UI/UX Design, Artificial Intelligence, and Machine Learning.",
    note: "All programs completed or in active professional track (2024–2026).",
    items: [
      {
        id: "instant-uiux",
        issuerBadge: "Instant",
        title: "UI/UX Design Diploma (75 Hours)",
        issuerPlatform: "Instant Software Solutions · Figma & Prototyping",
        issuedDate: "Completed Mar 2026",
        credentialId: "CERT: INSTANT-UIUX-75H",
        verifyUrl: "#contact",
      },
      {
        id: "iti-aiml",
        issuerBadge: "ITI",
        title: "AI & Machine Learning Foundations Level 1 (90 Hours)",
        issuerPlatform: "Information Technology Institute (ITI)",
        issuedDate: "Aug – Sep 2026",
        credentialId: "CERT: ITI-AIML-90H",
        verifyUrl: "#contact",
      },
      {
        id: "mcit-nti-ai",
        issuerBadge: "MCIT · NTI",
        title: "Artificial Intelligence Ambassadors Program",
        issuerPlatform: "MCIT & National Telecommunication Institute",
        issuedDate: "Successfully Completed",
        credentialId: "CERT: MCIT-NTI-AI",
        verifyUrl: "#contact",
      },
    ] as CertificationItem[],
  },
  contact: {
    eyebrow: "05 — LET’S CONNECT",
    heading: ["Ready to learn,", "design, and build."],
    subheading:
      "Based in Cairo, Egypt — seeking a student internship or junior opportunity in UI/UX design and AI-assisted development. Reach me at keomariiipor@gmail.com or 01289409918.",
    dropLineLabel: "DROP ME A LINE",
    socialsLabel: "DIRECT & CV",
    formHeading: "Tell me a little about it.",
    projectTypes: [
      "Student Internship Opportunity",
      "UI/UX Design (Figma)",
      "AI-Assisted Development",
      "Collaboration / Project",
      "General Inquiry",
    ],
    socials: [
      { name: "Call: 01289409918", href: "tel:01289409918" },
      { name: "Email Omar", href: "mailto:keomariiipor@gmail.com" },
      { name: "Download CV", href: "/Omar_Ibrahim_CV.pdf" },
    ],
    footerLeft: "© 2026 Omar Ibrahim Elsayed. Cairo, Egypt.",
    footerRight: "Computer Science · UI/UX Design · AI Foundations.",
  },
};
