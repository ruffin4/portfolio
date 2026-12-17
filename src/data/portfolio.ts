import projectIzotra from '../assets/images/izotra.png';
import projectSaas from '../assets/images/Capture_d’écran_du_2026-05-08_10-16-33_1778227414729.png';
import projectEcommerce from '../assets/images/Capture_d’écran_du_2026-05-08_10-16-41_1778227414729.png';
import projectFinance from '../assets/images/Capture_d’écran_du_2026-05-08_10-17-24_1778227414729.png';
import projectChat from '../assets/images/Capture_d’écran_du_2026-05-08_10-17-59_1778227414729.png';
import projectTask from '../assets/images/Capture_d’écran_du_2026-05-08_10-18-34_1778227414729.png';

export const profileData = {
  name: "Ruffin Rafanomezantsoa",
  role: "Développeur Web Fullstack Junior | DevOps",
  shortDesc: "Développeur web passionné, je conçois et réalise des applications web modernes et performantes en accompagnant mes clients de l'idée initiale jusqu'à la mise en ligne.",
  location: "Madagascar — Remote Available",
  availability: "Disponible pour des projets freelance",
  stats: [
    { label: "Années d'expérience", value: "1+" },
    { label: "Projets livrés", value: "5+" },
    { label: "Technologies maîtrisées", value: "10+" },
    { label: "Clients satisfaits", value: "3+" },
  ],
  socials: {
    github: "https://github.com/ruffin4",
    linkedin: "https://linkedin.com",
    email: "ruffinrafanomezantsoa2@gmail.com",
    phone: "+261 38 95 396 24",
    whatsapp: "https://wa.me/+261389539624",
    facebook: "https://facebook.com",
  }
};

export const skillCategories = [
  {
    title: "Backend & API",
    items: [
      { name: "Node.js", icon: "SiNodedotjs", color: "#68a063" },
      { name: "NestJS", icon: "SiNestjs", color: "#e0234e" },
      { name: "Express", icon: "SiExpress", color: "#ffffff" },
      { name: "Next.js", icon: "SiNextdotjs", color: "#ffffff" },
    ]
  },
  {
    title: "Frontend & UI",
    items: [
      { name: "React.js", icon: "SiReact", color: "#61dafb" },
      { name: "TypeScript", icon: "SiTypescript", color: "#3178c6" },
      { name: "JavaScript", icon: "SiJavascript", color: "#f7df1e" },
      { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#06b6d4" },
    ]
  },
  {
    title: "DevOps & Déploiement",
    items: [
      { name: "Docker", icon: "SiDocker", color: "#2496ed" },
      { name: "Nginx", icon: "SiNginx", color: "#009639" },
      { name: "GitHub Actions", icon: "SiGithubactions", color: "#2088ff" },
      { name: "Linux", icon: "SiLinux", color: "#fcc624" },
    ]
  },
  {
    title: "Données & Outils",
    items: [
      { name: "PostgreSQL", icon: "SiPostgresql", color: "#336791" },
      { name: "MySQL", icon: "SiMysql", color: "#4479a1" },
      { name: "MongoDB", icon: "SiMongodb", color: "#008000" },
      { name: "Prisma", icon: "SiPrisma", color: "#2d3748" },
      { name: "Git / GitHub / Gitlab", icon: "SiGit", color: "#f05032" },
    ]
  }
];

export const additionalSkills = [
  "Redis",
  "JWT",
  "REST API",
  "Postman",
  "Figma",
  "HTML / CSS",
];

export const skills = {
  frontend: [
    { name: "React", icon: "SiReact" },
    { name: "Next.js", icon: "SiNextdotjs" },
    { name: "TypeScript", icon: "SiTypescript" },
    { name: "JavaScript", icon: "SiJavascript" },
    { name: "Tailwind CSS", icon: "SiTailwindcss" },
    { name: "Framer Motion", icon: "SiFramer" },
    { name: "Redux", icon: "SiRedux" },
  ],
  backend: [
    { name: "Node.js", icon: "SiNodedotjs" },
    { name: "NestJS", icon: "SiNestjs" },
    { name: "Express", icon: "SiExpress" },
  ],
  database: [
    { name: "PostgreSQL", icon: "SiPostgresql" },
    { name: "MySQL", icon: "SiMysql" },
    { name: "Prisma", icon: "SiPrisma" },
    { name: "Redis", icon: "SiRedis" },
    { name: "MongoDB", icon: "SiMongodb" }

  ],
  devops: [
    { name: "Docker", icon: "SiDocker" },
    { name: "Ubuntu", icon: "SiUbuntu" },
    { name: "Nginx", icon: "SiNginx" },
    { name: "GitHub Actions", icon: "SiGithubactions" },
  ],
  tools: [
    { name: "Git / GitHub / Gitlab", icon: "SiGit" },
    { name: "Figma", icon: "SiFigma" },
    { name: "Postman", icon: "SiPostman" }
  ]
};

export const projects = [
  {
    title: "iZOTRA",
    description: "Plateforme de gestion de la mobilité urbaine à Madagascar : enregistrement des véhicules, stationnements, paiements digitaux et contrôle des infractions, avec une application mobile dédiée aux agents de terrain.",
    image: projectIzotra,
    tech: ["React", "Vite", "Leaflet", "API REST", "Android"],
    status: "PROJET PHARE",
    statusColor: "green",
    category: "PLATEFORME WEB",
    github: "#",
    live: "https://izotra.tsirylab.com/",
    featured: true,
  },
  {
    title: "SaaS Dashboard Platform",
    description: "Dashboard analytique multi-tenant avec traitement de données en temps réel et widgets personnalisables.",
    image: projectSaas,
    tech: ["Next.js", "Prisma", "Redis", "Tailwind"],
    status: "TERMINÉ",
    statusColor: "green",
    category: "WEB APP",
    github: "#",
    live: "#",
    featured: false,
  },
  {
    title: "E-commerce Application",
    description: "Boutique e-commerce headless haute conversion avec paiement sécurisé et gestion des stocks.",
    image: projectEcommerce,
    tech: ["React", "Node.js", "MySQL", "Stripe"],
    status: "TERMINÉ",
    statusColor: "green",
    category: "E-COMMERCE",
    github: "#",
    live: "#",
    featured: false,
  },
  {
    title: "Finance Management App",
    description: "Application de gestion de finances personnelles avec visualisations interactives et catégorisation automatique.",
    image: projectFinance,
    tech: ["Next.js", "PostgreSQL", "Prisma", "Chart.js"],
    status: "TERMINÉ",
    statusColor: "green",
    category: "WEB APP",
    github: "#",
    live: "#",
    featured: false,
  },
  {
    title: "Real-time Chat Platform",
    description: "Application de messagerie instantanée avec salons de discussion, notifications en temps réel et partage de fichiers.",
    image: projectChat,
    tech: ["Node.js", "Socket.io", "React", "Redis"],
    status: "TERMINÉ",
    statusColor: "green",
    category: "WEB APP",
    github: "#",
    live: "#",
    featured: false,
  },
  {
    title: "Task Management System",
    description: "Outil de gestion de tâches collaboratif avec tableaux Kanban, gestion d'équipe et suivi de progression.",
    image: projectTask,
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    status: "TERMINÉ",
    statusColor: "green",
    category: "WEB APP",
    github: "#",
    live: "#",
    featured: false,
  }
];

export const services = [
  {
    title: "Sites Web Professionnels",
    description: "Création de sites vitrines élégants, boutiques e-commerce performantes et blogs optimisés pour le référencement.",
    icon: "Globe",
  },
  {
    title: "Applications Web sur Mesure",
    description: "Développement d'applications métier personnalisées, tableaux de bord interactifs et outils de gestion adaptés à vos besoins.",
    icon: "Layers",
  },
  {
    title: "Architectures Backend Robustes",
    description: "Conception de systèmes backend scalables avec Node.js ou NestJS. API REST sécurisées et performantes.",
    icon: "Database",
  },
  {
    title: "DevOps & Infrastructure",
    description: "Mise en place de pipelines CI/CD, containerisation Docker, configuration Nginx et déploiement sur VPS Linux.",
    icon: "Wrench",
  },
  {
    title: "Automatisation & Intégrations",
    description: "Automatisation de vos processus métier. Intégration d'API tierces et création de workflows intelligents.",
    icon: "Zap",
  },
  {
    title: "Maintenance & Support",
    description: "Suivi technique régulier, corrections de bugs, mises à jour de sécurité et optimisation continue de vos plateformes.",
    icon: "Shield",
  }
];

