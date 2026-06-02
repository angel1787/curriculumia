"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import TextProcessor from "@/components/tools/TextProcessor";
import { CareerLanguage, CareerTone, ResumeTemplate, ToolId } from "@/lib/types";

interface CareerToolClientProps {
  toolId: ToolId;
  icon: string;
  title: string;
  description: string;
  placeholder: string;
  processLabel: string;
  seoTitle: string;
  seoText: string;
}

const languages: { value: CareerLanguage; label: string; desc: string }[] = [
  { value: "es", label: "Espanol", desc: "Para Espana y LatAm" },
  { value: "en", label: "English", desc: "International jobs" },
];

const tones: { value: CareerTone; label: string; desc: string }[] = [
  { value: "profesional", label: "Profesional", desc: "Claro y directo" },
  { value: "ejecutivo", label: "Ejecutivo", desc: "Senior y estrategico" },
  { value: "natural", label: "Natural", desc: "Humano y cercano" },
  { value: "creativo", label: "Creativo", desc: "Diferencial y dinamico" },
];

const templates: { value: ResumeTemplate; label: string; desc: string }[] = [
  { value: "moderna", label: "Moderna azul", desc: "SaaS, tech y producto" },
  { value: "clasica", label: "Clasica", desc: "Empresa y direccion" },
  { value: "minimalista", label: "Minimal ATS", desc: "Filtros automaticos" },
  { value: "creativa", label: "Creativa", desc: "Marca personal" },
];

export default function CareerToolClient({
  toolId,
  icon,
  title,
  description,
  placeholder,
  processLabel,
  seoTitle,
  seoText,
}: CareerToolClientProps) {
  const [language, setLanguage] = useState<CareerLanguage>("es");
  const [tone, setTone] = useState<CareerTone>("profesional");
  const [template, setTemplate] = useState<ResumeTemplate>("moderna");

  return (
    <ToolLayout icon={icon} title={title} description={description}>
      <TextProcessor
        toolId={toolId}
        apiEndpoint="/api/generar-documento"
        placeholder={placeholder}
        processLabel={processLabel}
        loadingLabel="Generando con IA"
        maxChars={9000}
        getExtraBody={() => ({ tool: toolId, language, tone, template })}
        extraOptions={
          <div className="space-y-5">
            <OptionGroup title="Idioma">
              {languages.map((item) => (
                <OptionButton key={item.value} active={language === item.value} onClick={() => setLanguage(item.value)} label={item.label} desc={item.desc} />
              ))}
            </OptionGroup>

            <OptionGroup title="Tono">
              {tones.map((item) => (
                <OptionButton key={item.value} active={tone === item.value} onClick={() => setTone(item.value)} label={item.label} desc={item.desc} />
              ))}
            </OptionGroup>

            <OptionGroup title="Plantilla">
              {templates.map((item) => (
                <OptionButton key={item.value} active={template === item.value} onClick={() => setTemplate(item.value)} label={item.label} desc={item.desc} />
              ))}
            </OptionGroup>
          </div>
        }
      />

      <div className="mt-12 prose prose-sm max-w-none text-slate-600 dark:text-slate-400 space-y-4">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">{seoTitle}</h2>
        <p>{seoText}</p>
      </div>
    </ToolLayout>
  );
}

function OptionGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">{title}</p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">{children}</div>
    </div>
  );
}

function OptionButton({
  active,
  onClick,
  label,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  desc: string;
}) {
  return (
    <button
      onClick={onClick}
      type="button"
      className={`flex flex-col items-start p-3 rounded-xl border-2 text-left transition-all duration-200 ${
        active
          ? "border-brand-500 bg-brand-50 dark:bg-brand-950/30"
          : "border-surface-200 dark:border-surface-700 hover:border-brand-300 dark:hover:border-brand-700"
      }`}
    >
      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{label}</span>
      <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{desc}</span>
    </button>
  );
}
