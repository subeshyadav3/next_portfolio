export interface ProjectItem {
  title: string;
  tagline?: string;
  description: string;
  photo: string[];
  stack: string[];
  projectLink: string;
  githubLink?: string;
}

const projectsData: ProjectItem[] = [
  {
    title: "Transparent Nepal: Full-Stack E-Governance Portal",
    tagline: "Civic Budget & Infrastructure Tracking",
    description:
      "Architected a civic transparency and public-budget tracking portal featuring role-based access control (NextAuth), project milestone tracking, citizen reporting workflows, and real-time analytics backed by PostgreSQL and Prisma.",
    photo: [
      "/projects/egov/home.png",
      "/projects/egov/citizen.png",
      "/projects/egov/project_main.png",
      "/projects/egov/project_inside.png",
      "/projects/egov/analytics.png",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "NextAuth", "ShadCn", "Prisma", "PostgreSQL"],
    projectLink: "https://egov-nepal.vercel.app/",
    githubLink: "https://github.com/subeshyadav3/Transparent_Nepal_eGovernance_Project",
  },
  {
    title: "Thesis & Project Management System (IOE)",
    tagline: "5-Role Academic MIS · Pulchowk Campus",
    description:
      "Full-stack academic MIS built for managing bachelor project groups and master's theses at IOE Pulchowk Campus. Implements 5-role RBAC (Maintainer, Coordinator, Supervisor, Student, External Examiner), proposal reviews, grading rubrics, email alerts, and Excel bulk imports.",
    photo: [
      "/projects/thesis/home.png",
      "/projects/thesis/dashboard.png",
      "/projects/thesis/evaluation.png",
    ],
    stack: ["React 18", "Node.js", "Express", "PostgreSQL", "Prisma", "JWT"],
    projectLink: "https://github.com/subeshyadav3/project-thesis_MIS",
    githubLink: "https://github.com/subeshyadav3/project-thesis_MIS",
  },
  {
    title: "Smart Mart Management System",
    tagline: "Retail POS, Inventory & Loyalty",
    description:
      "End-to-end retail POS and inventory platform with staff authentication, SKU stock tracking, automated invoicing, customer loyalty tiers, and daily sales reporting built on Next.js, Express, PostgreSQL, and Prisma.",
    photo: [],
    stack: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Prisma", "JWT", "Tailwind"],
    projectLink: "https://github.com/subeshyadav3/smart_mart_mgmt_system",
    githubLink: "https://github.com/subeshyadav3/smart_mart_mgmt_system",
  },
  {
    title: "Next.js Full-Stack Blog with AI Summarization",
    tagline: "Publishing Platform & AI Summaries",
    description:
      "Modern publishing platform powered by Next.js API routes, Prisma ORM, PostgreSQL, Clerk authentication, shadcn/ui, and automated article summarization.",
    photo: ["/projects/blog.png", "/projects/blog1.png", "/projects/blog2.png"],
    stack: ["Next.js", "TypeScript", "Tailwind", "Clerk", "ShadCn", "OpenAI"],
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
    title: "Tech Store — MERN Stack E-Commerce",
    tagline: "Full-Stack Storefront & Admin",
    description:
      "Full-stack e-commerce storefront and admin panel featuring inventory CRUD, cart state, checkout workflows, and payment integration.",
    photo: ["/projects/store.png", "/projects/store1.png", "/projects/store2.png"],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    projectLink: "https://frontendstore-five.vercel.app/",
    githubLink: "https://github.com/subeshyadav3/store",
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
