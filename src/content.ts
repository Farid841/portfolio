export const profile = {
  name: "Farid M.",
  title: "Full-Stack Developer & DevOps/MLOps Engineer",
  pitch: "I build web and mobile products end to end, then deploy and run them reliably in production.",
  freelancer: "https://www.freelancer.com/u/farid0051",
  github: "https://github.com/YOUR_GITHUB",
};

export const services = [
  {
    title: "Web apps & SaaS",
    text: "Dashboards, back-offices and multi-tenant SaaS with Django, Next.js and React.",
    tags: ["Django", "DRF", "React", "Next.js", "PostgreSQL"],
  },
  {
    title: "Mobile apps",
    text: "Cross-platform apps with React Native and Expo, backed by clean REST APIs.",
    tags: ["React Native", "Expo", "TypeScript"],
  },
  {
    title: "DevOps & Cloud",
    text: "Containerised deployments, Kubernetes clusters and CI/CD pipelines that just work.",
    tags: ["Kubernetes", "Helm", "Docker", "GitLab CI", "GitHub Actions"],
  },
  {
    title: "MLOps & AI",
    text: "ML models in production, real-time streaming, AI agents and workflow automation.",
    tags: ["MLflow", "Kafka", "FastAPI", "n8n", "LLMs"],
  },
];

export const projects = [
  {
    name: "OpsBoard",
    text: "Team task & operations dashboard: JWT auth, role-based access, live KPIs, CSV export, Docker and CI.",
    stack: ["Django REST", "React", "TypeScript", "PostgreSQL", "Docker"],
    image: "/opsboard.png",
    href: "https://github.com/YOUR_GITHUB/opsboard",
  },
  {
    name: "Real-time ML pipeline (professional)",
    text: "MLflow-tracked models wired to Kafka streams for real-time classification of astronomical alerts, deployed on Kubernetes with Helm.",
    stack: ["MLflow", "Kafka", "Kubernetes", "Helm", "CI/CD"],
  },
];

export const steps = [
  ["Scope", "A short call or message thread to pin down goals, deliverables and timeline."],
  ["Build", "Iterative delivery with regular updates and a staging link you can test."],
  ["Ship", "Deployment, documentation and handover — plus support after launch."],
];
