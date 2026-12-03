export const profile = {
  firstName: "Farid",
  initials: "FM",
  freelancer: "https://www.freelancer.com/u/farid0051",
  github: "https://github.com/Farid841",
  // Drop a square photo at public/avatar.jpg and set this to "/avatar.jpg"
  avatar: null as string | null,
};

export const experience = [
  { role: "DevOps / MLOps Engineer", org: "Fink", detail: "2025 – now · Real-time ML on Kubernetes" },
  { role: "Lead Developer", org: "Fintech startup", detail: "2026 – now · Mobile app and APIs" },
];

export const pipeline = ["Code", "Build", "Container", "Cluster", "Users"];

export const stack: { name: string; note: string }[] = [
  { name: "Django", note: "REST APIs, admin, auth" },
  { name: "React", note: "Web apps with TypeScript" },
  { name: "Next.js", note: "Sites and SaaS front-ends" },
  { name: "React Native", note: "iOS and Android with Expo" },
  { name: "PostgreSQL", note: "Schemas, queries, migrations" },
  { name: "Docker", note: "Images and Compose stacks" },
  { name: "Kubernetes", note: "Helm, KEDA, k3s" },
  { name: "GitHub Actions", note: "Tests and deploys on every push" },
  { name: "MLflow", note: "Model tracking and release" },
  { name: "Kafka", note: "Real-time streams" },
  { name: "n8n", note: "Workflow automation" },
];

export const opsboard = {
  name: "OpsBoard",
  summary: "A task and operations dashboard for small teams. Managers assign work, staff update their own tasks, everyone sees workload at a glance.",
  stack: "Django REST · React · TypeScript · PostgreSQL · Docker",
  image: "/opsboard.png",
  href: "https://github.com/Farid841/opsboard",
};

export const process = [
  { title: "Scope", text: "We agree on what ships, by when, in a short written brief." },
  { title: "Build", text: "You get a staging link early and updates every few days." },
  { title: "Ship", text: "Deployed, documented and handed over, with support after launch." },
];
