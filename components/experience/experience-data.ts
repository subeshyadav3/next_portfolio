export interface ExperienceItem {
  logo?: string;
  logoAlt: string;
  organization: string;
  position: string;
  location?: string;
  currentlyWorkHere: boolean;
  startDate: Date;
  endDate: Date | null;
  tags?: string[];
  summary: string[];
}

const experienceData: ExperienceItem[] = [
  {
    logo: "/logo.svg",
    logoAlt: "Institute of Engineering (IOE), Tribhuvan University",
    organization: "Institute of Engineering (IOE) · Office of the Dean, TU",
    position: "Web Development Intern (On-Site)",
    location: "Pulchowk, Lalitpur",
    currentlyWorkHere: true,
    startDate: new Date(2026, 2),
    endDate: null,
    tags: ["DISI", "Full-Stack", "PostgreSQL / MySQL", "System Design"],
    summary: [
      "Building the Decision Information System of IOE (DISI) under the IOE Office of the Dean's on-site institutional software engineering program.",
      "Designing relational database schemas, REST APIs, and responsive frontend/backend modules with role-based workflows.",
      "Writing system documentation, executing integration tests, and collaborating on-site with faculty and engineering leads.",
    ],
  },
  {
    logo: "/projects/c4n.png",
    logoAlt: "Code for Nepal",
    organization: "Code for Nepal",
    position: "Data Science Fellow",
    location: "Remote",
    currentlyWorkHere: false,
    startDate: new Date(2025, 4),
    endDate: new Date(2025, 11),
    tags: ["Python", "SQL", "Pandas", "ML"],
    summary: [
      "Completed an intensive fellowship in Python data analysis, SQL querying, and predictive modeling.",
      "Built end-to-end analytical workflows and forecasting pipelines using pandas, scikit-learn, and Jupyter Notebooks.",
    ],
  },
  {
    logo: "/projects/upwork.png",
    logoAlt: "Freelance Full-Stack",
    organization: "Independent / Client Projects",
    position: "Freelance Full-Stack Developer",
    location: "Kathmandu, Nepal",
    currentlyWorkHere: false,
    startDate: new Date(2025, 0),
    endDate: new Date(2026, 1),
    tags: ["Next.js", "React", "Node.js", "PostgreSQL"],
    summary: [
      "Delivered full-stack web applications using React, Next.js, Node.js, PostgreSQL, and MongoDB.",
      "Translated client requirements into responsive UIs, RESTful APIs, and optimized database queries.",
    ],
  },
  {
    logo: "/projects/blogger.png",
    logoAlt: "Educational Publishing",
    organization: "Neb Master / Independent",
    position: "Technical & Education Content Creator",
    location: "Nepal",
    currentlyWorkHere: false,
    startDate: new Date(2018, 3),
    endDate: new Date(2023, 3),
    tags: ["SEO", "Analytics", "Technical Writing"],
    summary: [
      "Built and scaled educational study portals serving Nepali SEE, BLE, and NEB students with structured notes and exam resources.",
      "Applied technical SEO, keyword research, and Google Analytics to grow organic student readership.",
    ],
  },
];

export default experienceData;
