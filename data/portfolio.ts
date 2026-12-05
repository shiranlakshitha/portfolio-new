import type { Project, TimelineEntry } from "@/lib/types";

export type { Project, ProjectAccent, ProjectStatus, TimelineEntry } from "@/lib/types";

export const portfolio = {
  profile: {
    name: "Shiran Lakshitha",
    title: "Computer Science Undergraduate · Full-Stack & Cloud",
    intro:
      "I’m a Computer Science undergraduate with software engineering internship experience. I build full-stack web applications and pair them with practical cloud and DevOps workflows—containerizing services, automating CI/CD pipelines, and deploying across AWS and Azure.",
    about:
      "I started in software development, where I learned how applications are built, tested, and improved with a team. Today I work across the full stack—building interfaces, APIs, and data layers—while developing my cloud and DevOps skills to package, automate, and run applications reliably. I’m pursuing a BSc (Hons) in Computer Science in the Software Engineering stream, and I’m looking for opportunities to grow across full-stack development and cloud infrastructure.",
  },
  social: {
    email: "",
    github: "https://github.com/shiranlakshitha",
    linkedin: "https://www.linkedin.com/in/shiran-lakshitha",
  },
  cv: {
    url: "",
    label: "Download CV",
  },
  projects: [
    {
      title: "Azure VM Deployment with CI/CD",
      description:
        "A containerized Next.js and Node.js application delivered to an Azure virtual machine through an automated GitHub Actions workflow, with Nginx routing traffic to the application.",
      technologies: ["Azure VM", "Docker", "GitHub Actions", "Nginx", "Next.js", "Node.js"],
      flow: ["GitHub Actions", "Docker", "Azure VM", "Nginx"],
      status: "Featured",
      accent: "azure",
      featured: true,
      enabled: true,
      repositoryUrl: "",
      liveUrl: "",
    },
    {
      title: "AWS ECR Container Pipeline",
      description:
        "A secure build-and-push pipeline for a Next.js Docker image, using GitHub Actions and AWS IAM OIDC to publish images to Amazon ECR without long-lived access keys.",
      technologies: ["AWS", "Amazon ECR", "IAM OIDC", "Docker", "GitHub Actions", "Next.js"],
      flow: ["GitHub Actions", "IAM OIDC", "Docker build", "Amazon ECR"],
      status: "In progress",
      accent: "aws",
      featured: false,
      enabled: true,
      repositoryUrl: "",
      liveUrl: "",
    },
    {
      title: "Kubernetes Deployment Lab",
      description:
        "A hands-on Next.js container deployment using Kubernetes Deployment and Service resources, tested locally with minikube.",
      technologies: ["Kubernetes", "minikube", "Docker", "Next.js"],
      flow: ["Docker image", "Deployment", "Service", "minikube"],
      status: "Lab",
      accent: "kubernetes",
      featured: false,
      enabled: true,
      repositoryUrl: "",
      liveUrl: "",
    },
    {
      title: "Next.js Deployment to Amazon EKS",
      description:
        "A planned delivery path that builds a Next.js container in GitHub Actions, stores it in Amazon ECR, and deploys it to an Amazon EKS cluster.",
      technologies: ["Amazon EKS", "Amazon ECR", "Kubernetes", "Docker", "GitHub Actions"],
      flow: ["GitHub Actions", "Amazon ECR", "Amazon EKS"],
      status: "In progress",
      accent: "aws",
      featured: false,
      enabled: true,
      repositoryUrl: "",
      liveUrl: "",
    },
  ] satisfies Project[],
  skills: [
    { category: "Frontend & Full-Stack", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
    { category: "Backend & Databases", items: [".NET Web API", "Node.js", "Express.js", "MongoDB", "SQL Server"] },
    { category: "Cloud & Containers", items: ["AWS", "Azure", "Docker", "Docker Compose", "Kubernetes"] },
    { category: "CI/CD & Infrastructure", items: ["GitHub Actions", "Terraform basics", "Linux", "Nginx"] },
  ],
  timeline: [
    {
      type: "experience",
      organization: "Wishmiq Ltd",
      role: "Software Engineering Intern",
      date: "",
      summary:
        "Contributed to application development and quality assurance while collaborating through a pull-request-based workflow.",
      highlights: ["Application development", "QA testing", "Pull-request collaboration"],
    },
    {
      type: "experience",
      organization: "NexteraTech",
      role: "Software Engineering Intern",
      date: "",
      summary:
        "Worked on Pulze-HR features supporting day-to-day workforce and payroll operations.",
      highlights: ["Shift scheduling", "Rosters and attendance", "Payroll features"],
    },
    {
      type: "education",
      organization: "BSc (Hons) Computer Science",
      role: "Software Engineering stream · In progress",
      date: "",
      summary:
        "Undergraduate study focused on software engineering foundations and applied computing.",
      highlights: [],
    },
    {
      type: "education",
      organization: "Higher National Diploma",
      role: "Software Engineering",
      date: "",
      summary: "Completed higher national diploma studies in software engineering.",
      highlights: [],
    },
    {
      type: "education",
      organization: "Diploma",
      role: "Software Engineering",
      date: "",
      summary: "Completed diploma studies in software engineering.",
      highlights: [],
    },
  ] satisfies TimelineEntry[],
} as const;

export const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];
