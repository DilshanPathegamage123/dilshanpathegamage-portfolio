import type { ExperienceEntry } from "../types";

export const experience: ExperienceEntry[] = [
  {
    company: "Virstack Pvt Ltd",
    summary: "Building full-stack web and mobile products with agile international teams.",
    roles: [
      {
        role: "Associate Software Engineer",
        start: "Jul 2026",
        end: "Present",
        current: true,
        bullets: [
          "Integrated a third-party trading-card API into a mobile and web marketplace, with caching and rate limiting for faster responses.",
          "Engineered real-time live auctions and chat with WebSockets and atomic Redis locking, plus Stripe subscription billing.",
          "Led technical discovery of Flutter Flame, Rive, and Tiled, defining the architecture roadmap for an in-app game module.",
          "Introduced Graphify, a knowledge-graph tool, into the team's AI coding workflow, significantly reducing assistant token usage.",
        ],
        tech: ["MERN", "Flutter/Dart", "WebSockets", "Redis", "Stripe", "Flame"],
      },
      {
        role: "Trainee Software Engineer",
        start: "Dec 2025",
        end: "Jun 2026",
        current: false,
        bullets: [
          "Built a Bluetooth GATT server as an Android (AAR) library, streaming real-time JSON data between a golf app and AR smart glasses.",
          "Developed end-to-end modules from ER design to release, including Flutter animations, guided audio, and rewards for a mindfulness app.",
          "Managed cloud deployments, TestFlight and App Store releases, and CI/CD workflows with Docker, AWS, and NGINX.",
        ],
        tech: ["MERN", "Flutter/Dart", "Bluetooth GATT", "Docker", "AWS", "NGINX", "CI/CD"],
      },
      {
        role: "Intern Software Engineer",
        start: "Mar 2025",
        end: "Nov 2025",
        current: false,
        bullets: [
          "Built Flutter screens, a React.js admin CMS, and Zoom video consultations for a maternal healthcare mobile and web platform.",
          "Optimized RESTful APIs and MongoDB aggregation pipelines for search, filtering, scheduling, and appointment booking.",
          "Helped migrate a procurement vendor portal from serverless to decoupled services, and fixed critical bugs on a live enterprise platform.",
        ],
        tech: ["MERN", "Flutter/Dart", "MongoDB", "REST APIs", "Zoom"],
      },
    ],
  },
];
