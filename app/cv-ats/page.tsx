import { Metadata } from "next";
import CareerToolClient from "@/components/tools/CareerToolClient";

export const metadata: Metadata = {
  title: "CV ATS optimizado con IA",
  description: "Optimiza tu curriculum para sistemas ATS con palabras clave, estructura clara y secciones profesionales.",
};

export default function CvAtsPage() {
  return (
    <CareerToolClient
      toolId="ats"
      icon="ATS"
      title="Optimizador de CV ATS"
      description="Mejora tu curriculum para filtros automaticos con estructura legible, keywords y bullets orientados a impacto."
      placeholder="Pega tu CV actual y, si la tienes, la descripcion de la oferta. Incluye puesto objetivo, sector, herramientas y experiencia..."
      processLabel="Optimizar CV ATS"
      seoTitle="CV compatible con ATS"
      seoText="Los sistemas ATS leen mejor documentos claros, con secciones reconocibles y palabras clave relevantes. Esta herramienta te ayuda a mejorar tu CV antes de aplicar."
    />
  );
}
