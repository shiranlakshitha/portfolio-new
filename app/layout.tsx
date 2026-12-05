import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { portfolio } from "@/data/portfolio";

const description =
  "Shiran Lakshitha is a Computer Science undergraduate building full-stack web applications alongside practical cloud, DevOps, container, and CI/CD skills across AWS and Azure.";

export const metadata: Metadata = {
  title: `${portfolio.profile.name} — Full-Stack & Cloud Portfolio`,
  description,
  keywords: [
    "Shiran Lakshitha",
    "Full-Stack Development",
    "Cloud Engineering",
    "DevOps",
    "Next.js",
    ".NET Web API",
    "Express.js",
    "MongoDB",
    "SQL Server",
    "TypeScript",
    "AWS",
    "Azure",
    "Docker",
    "Kubernetes",
  ],
  authors: [{ name: portfolio.profile.name }],
  openGraph: {
    title: `${portfolio.profile.name} — Full-Stack & Cloud Portfolio`,
    description,
    type: "website",
    locale: "en_US",
    siteName: `${portfolio.profile.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.profile.name} — Full-Stack & Cloud Portfolio`,
    description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
