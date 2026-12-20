import type { ReactNode } from "react";
import { Cloud, Layers, type LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";
import { DiMsqlServer } from "react-icons/di";
import { FaAws } from "react-icons/fa6";
import {
  SiDocker,
  SiDotnet,
  SiExpress,
  SiGithubactions,
  SiKubernetes,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";

type BrandDefinition = {
  Icon: IconType | LucideIcon;
  color: string;
};

const WORD_BOUNDARY_CHARS = new Set([" ", "-", "/", ":"]);

const brands: Record<string, BrandDefinition> = {
  AWS: { Icon: FaAws, color: "#FF9900" },
  "Amazon ECR": { Icon: FaAws, color: "#FF9900" },
  "Amazon EKS": { Icon: FaAws, color: "#FF9900" },
  Azure: { Icon: VscAzure, color: "#0089D6" },
  "Azure VM": { Icon: VscAzure, color: "#0089D6" },
  Cloud: { Icon: Cloud, color: "#38BDF8" },
  Fullstack: { Icon: Layers, color: "#10B981" },
  Docker: { Icon: SiDocker, color: "#2496ED" },
  "Docker Compose": { Icon: SiDocker, color: "#2496ED" },
  "Docker image": { Icon: SiDocker, color: "#2496ED" },
  "Docker build": { Icon: SiDocker, color: "#2496ED" },
  Kubernetes: { Icon: SiKubernetes, color: "#326CE5" },
  minikube: { Icon: SiKubernetes, color: "#326CE5" },
  "GitHub Actions": { Icon: SiGithubactions, color: "#2088FF" },
  "Terraform basics": { Icon: SiTerraform, color: "#844FBA" },
  Linux: { Icon: SiLinux, color: "#FCC624" },
  Nginx: { Icon: SiNginx, color: "#009639" },
  "Next.js": { Icon: SiNextdotjs, color: "#F5F7FA" },
  React: { Icon: SiReact, color: "#61DAFB" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#38BDF8" },
  ".NET Web API": { Icon: SiDotnet, color: "#7C5CFF" },
  ".NET": { Icon: SiDotnet, color: "#7C5CFF" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  "Express.js": { Icon: SiExpress, color: "#E2E8F0" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  "SQL Server": { Icon: DiMsqlServer, color: "#CC2927" },
};

const brandsByLength = Object.entries(brands)
  .map(([name, definition]) => [name.toLowerCase(), definition] as const)
  .sort(([a], [b]) => b.length - a.length);

export function findBrandIcon(name: string): BrandDefinition | null {
  const trimmed = name.trim();
  if (!trimmed) return null;

  const exact = brands[name] ?? brands[trimmed];
  if (exact) return exact;

  const lower = trimmed.toLowerCase();
  for (const [key, definition] of brandsByLength) {
    if (!lower.startsWith(key)) continue;
    const nextChar = lower[key.length];
    if (nextChar !== undefined && WORD_BOUNDARY_CHARS.has(nextChar)) {
      return definition;
    }
  }

  return null;
}

export function BrandIcon({
  name,
  className = "size-4",
  fallback = null,
}: {
  name: string;
  className?: string;
  fallback?: ReactNode;
}) {
  const brand = findBrandIcon(name);
  if (!brand) return fallback;

  const { Icon, color } = brand;
  return <Icon className={className} style={{ color }} aria-hidden="true" />;
}
