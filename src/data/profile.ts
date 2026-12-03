// Single source of truth for personal details shown across the site.
// Update this file when your CV changes.

export const profile = {
  name: "Janith Prabhash",
  suffix: "R.K.",
  role: "Software Engineer",
  headline: "Java, Microservices & Cloud-Native Systems",
  tagline:
    "I build scalable Java 17/Spring Boot microservices, event-driven systems on Kafka, and cloud-native platforms on AWS EKS. Currently shipping institutional fintech at ZeroBeta.",
  location: "Colombo, Sri Lanka",
  email: "janithprabash944ugc@gmail.com",
  phone: "+94 71 123 5174",
  phoneHref: "tel:+94711235174",
  // File lives in /public; encodeURI handles the space in the filename.
  resumeUrl: encodeURI("/Janith Prabhash.pdf"),
  resumeDownloadName: "Janith_Prabhash_CV.pdf",
  github: "https://github.com/janithprabashrk",
  linkedin: "https://www.linkedin.com/in/janithrk",
  hackerrank: "https://www.hackerrank.com/profile/janithprabash941",
  medium: "https://medium.com/@janithprabhash",
};

export const stats = [
  { value: "2", label: "Industry roles" },
  { value: "7+", label: "Projects shipped" },
  { value: "3.34", label: "GPA · Second Upper" },
  { value: "10+", label: "Certifications" },
];

export type Experience = {
  company: string;
  role: string;
  team?: string;
  period: string;
  location: string;
  current?: boolean;
  highlights: { title: string; text: string }[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "ZeroBeta",
    role: "Software Engineer",
    team: "Institutional Fintech",
    period: "Jul 2026 – Present",
    location: "Colombo, Sri Lanka",
    current: true,
    highlights: [
      {
        title: "Event-driven microservices",
        text: "Engineered and integrated backend market data and financial services with Java 17, Spring Boot, Apache Kafka, REST APIs and MySQL, designed for high throughput and reliability.",
      },
      {
        title: "Cloud-native deployment",
        text: "Containerized services with Docker and deployed workloads on AWS EKS (Kubernetes), using kubectl and k9s for cluster diagnostics and production troubleshooting.",
      },
      {
        title: "Tokenization & risk portals",
        text: "Built type-safe Backend-for-Frontend integrations and production UI workflows in TypeScript, React, Next.js, Zod and Zustand for institutional collateral and risk platforms.",
      },
    ],
    stack: ["Java 17", "Spring Boot", "Kafka", "MySQL", "Docker", "AWS EKS", "Next.js", "TypeScript"],
  },
  {
    company: "WSO2",
    role: "Software Engineer Intern",
    team: "API Manager Engineering",
    period: "Nov 2025 – Apr 2026",
    location: "Colombo, Sri Lanka",
    highlights: [
      {
        title: "API governance engine",
        text: "Designed and implemented an automated lifecycle governance engine for WSO2 API Manager in Java/OSGi, introducing a GENERIC validation rule category to enforce OpenAPI compliance.",
      },
      {
        title: "Duplicate API detection",
        text: "Built a multi-stage detection pipeline combining MinHash / Locality-Sensitive Hashing with Azure vector embeddings, backed by PostgreSQL and Redis.",
      },
      {
        title: "Resilience & testing",
        text: "Integrated Resilience4j circuit breakers to protect gateway performance, and wrote Cypress E2E suites alongside React compliance dashboards for the Admin and Publisher portals.",
      },
    ],
    stack: ["Java", "OSGi", "PostgreSQL", "Redis", "MinHash/LSH", "Azure Embeddings", "Resilience4j", "Cypress", "React"],
  },
];
