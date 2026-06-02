export type ToolId = "cv" | "carta" | "ats" | "linkedin";

export type CareerLanguage = "es" | "en";
export type CareerTone = "profesional" | "ejecutivo" | "natural" | "creativo";
export type ResumeTemplate = "moderna" | "clasica" | "minimalista" | "creativa";

export interface ToolConfig {
  id: ToolId;
  label: string;
  description: string;
  icon: string;
  slug: string;
  color: string;
  bgColor: string;
}

export interface HistoryItem {
  id: string;
  tool: ToolId;
  input: string;
  output: string;
  timestamp: number;
  options?: Record<string, string>;
}

export interface ProcessResult {
  output: string;
  error?: string;
}

export const TOOLS: ToolConfig[] = [
  {
    id: "cv",
    label: "CV IA",
    description: "Genera un curriculum profesional adaptado al puesto objetivo.",
    icon: "CV",
    slug: "/generador-cv",
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
  },
  {
    id: "carta",
    label: "Carta IA",
    description: "Crea cartas de presentacion personalizadas para cada oferta.",
    icon: "CP",
    slug: "/carta-presentacion",
    color: "text-cyan-600",
    bgColor: "bg-cyan-50 dark:bg-cyan-950/30",
  },
  {
    id: "ats",
    label: "CV ATS",
    description: "Optimiza tu CV con estructura clara y palabras clave relevantes.",
    icon: "ATS",
    slug: "/cv-ats",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50 dark:bg-indigo-950/30",
  },
  {
    id: "linkedin",
    label: "LinkedIn IA",
    description: "Genera titular, acerca de y experiencia para tu perfil LinkedIn.",
    icon: "IN",
    slug: "/perfil-linkedin",
    color: "text-sky-600",
    bgColor: "bg-sky-50 dark:bg-sky-950/30",
  },
];
