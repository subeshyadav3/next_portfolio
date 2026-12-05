export interface ProjectItem {
  title: string;
  badge?: string;
  tagline?: string;
  isPrivate?: boolean;
  description: string;
  photo: string[];
  screenLabels?: string[];
  stack: string[];
  projectLink?: string;
  githubLink?: string;
}

const projectsData: ProjectItem[] = [
  {
    title: "Decision Information System of IOE (DISI)",
    badge: "Internship Project · Private System",
    tagline: "IOE Office of the Dean, Tribhuvan University",
    isPrivate: true,
    description:
      "Institutional governance platform built on-site during my Web Development Internship at the IOE Office of the Dean. Connects committee proposals, scheduled meetings, attendance, structured minutes, and finalized decisions with two-tier RBAC, Bikram Sambat calendar formatting, Excel bulk import, and PDF export.",
    photo: [
      "/projects/disi/dashboard.webp",
      "/projects/disi/proposals.webp",
      "/projects/disi/decisions.webp",
      "/projects/disi/reports.webp",
    ],
    screenLabels: ["Dashboard", "Proposals", "Decisions", "Reports"],
    stack: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
      "JWT",
    ],
  },
  {
    title: "Tech Store — MERN Stack E-Commerce",
    badge: "Live Production Build",
    tagline: "Full-Stack Storefront & Admin CRUD",
    description:
      "Full-stack e-commerce platform and admin dashboard featuring product catalog search, persistent cart state, order checkout workflows, and role-protected inventory CRUD built on React, Node.js, Express, and MongoDB.",
    photo: ["/projects/store.png", "/projects/store1.png", "/projects/store2.png"],
    screenLabels: ["Storefront", "Catalog", "Admin"],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    projectLink: "https://frontendstore-five.vercel.app/",
    githubLink: "https://github.com/subeshyadav3/store",
  },
  {
    title: "Thesis & Project Management System (IOE)",
    badge: "Pulchowk Campus MIS",
    tagline: "5-Role Academic MIS · Group, Rubric & PDF Engine",
    description:
      "Full-stack academic MIS built for managing bachelor project groups and master's theses at IOE Pulchowk Campus. Implements 5-role RBAC (Maintainer, Coordinator, Supervisor, Student, External Examiner), proposal submissions, weighted grading rubrics, live printable PDF evaluation sheets, email alerts, and Excel bulk imports.",
    photo: [
      "/projects/thesis/home.png",
      "/projects/thesis/dashboard.png",
      "/projects/thesis/evaluation.png",
      "/projects/thesis/pdf.png",
      "/projects/thesis/student.png",
      "/projects/thesis/submissions.png",
    ],
    screenLabels: [
      "Dashboard",
      "Projects",
      "Grading",
      "PDF Review",
      "Student",
      "Submissions",
    ],
    stack: ["React 18", "Node.js", "Express", "PostgreSQL", "Prisma", "JWT"],
    projectLink: "https://github.com/subeshyadav3/project-thesis_MIS",
    githubLink: "https://github.com/subeshyadav3/project-thesis_MIS",
  },
  {
    title: "Transparent Nepal: Full-Stack E-Governance Portal",
    tagline: "Civic Budget & Infrastructure Tracking",
    description:
      "Civic transparency and public-budget tracking portal featuring role-based access control (NextAuth), project milestone tracking, citizen reporting workflows, and analytics backed by PostgreSQL and Prisma.",
    photo: [
      "/projects/egov/home.png",
      "/projects/egov/citizen.png",
      "/projects/egov/project_main.png",
      "/projects/egov/project_inside.png",
      "/projects/egov/analytics.png",
    ],
    screenLabels: ["Portal", "Citizen", "Projects", "Detail", "Analytics"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "NextAuth", "Shadcn UI", "Prisma", "PostgreSQL"],
    projectLink: "https://egov-nepal.vercel.app/",
    githubLink: "https://github.com/subeshyadav3/Transparent_Nepal_eGovernance_Project",
  },
  {
    title: "Smart Mart Management System",
    tagline: "Retail POS, Inventory & Loyalty",
    description:
      "End-to-end retail POS and inventory platform with staff authentication, SKU stock tracking, automated invoicing, customer loyalty tiers, and daily sales reporting built on Next.js, Express, PostgreSQL, and Prisma.",
    photo: [],
    stack: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Prisma", "JWT", "Tailwind CSS"],
    projectLink: "https://github.com/subeshyadav3/smart_mart_mgmt_system",
    githubLink: "https://github.com/subeshyadav3/smart_mart_mgmt_system",
  },
  {
    title: "Next.js Full-Stack Blog with AI Summarization",
    tagline: "Publishing Platform & AI Summaries",
    description:
      "Modern publishing platform powered by Next.js API routes, Prisma ORM, PostgreSQL, Clerk authentication, shadcn/ui, and automated article summarization.",
    photo: ["/projects/blog.png", "/projects/blog1.png", "/projects/blog2.png"],
    screenLabels: ["Home", "Article", "Summary"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Clerk", "Shadcn UI", "OpenAI"],
    projectLink: "https://blog-app-tau-ashy.vercel.app/",
    githubLink: "https://github.com/subeshyadav3/blog_app",
  },
  {
    title: "Kathmandu AQI Predictor",
    tagline: "Time-Series ML Forecasting",
    description:
      "End-to-end data science pipeline analyzing historical Kathmandu air quality trends and forecasting AQI with Facebook Prophet inside an interactive Streamlit app.",
    photo: ["/projects/aqi.png", "/projects/aqi1.png"],
    stack: ["Python", "Streamlit", "Pandas"],
    projectLink: "https://kathmanduairqualityforecasting.streamlit.app/",
    githubLink: "https://github.com/subeshyadav3/AQI_Prediction_Kathmandu",
  },
  {
    title: "Nepal Premier League (NPL) REST API",
    tagline: "Sports Data & Match Endpoints",
    description:
      "Structured REST API serving Nepal Premier League match, squad, and tournament statistics for client applications and analytics dashboards.",
    photo: ["/projects/npl.png"],
    stack: ["Node.js", "Express"],
    projectLink: "https://nepal-premiere-league-npl-api.vercel.app/",
    githubLink: "https://github.com/subeshyadav3/Nepal_Premier_League-NPL-_API",
  },
  {
    title: "Developer Portfolio Design",
    tagline: "Next.js & Tailwind UI",
    description:
      "Responsive developer portfolio built with Next.js, Tailwind CSS, and shadcn/ui.",
    photo: ["/projects/portfolio.png"],
    stack: ["Next.js", "Tailwind CSS", "Shadcn UI"],
    projectLink: "https://paudelsangam.com.np/",
    githubLink: "https://github.com/subeshyadav3/sangam_portfolio_design",
  },
];

export default projectsData;
