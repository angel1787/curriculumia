import { Metadata } from "next";
import CareerToolClient from "@/components/tools/CareerToolClient";

export const metadata: Metadata = {
  title: "Generador de CV IA gratis",
  description: "Crea un curriculum profesional con IA en espanol o ingles. Plantillas visuales, enfoque ATS y descarga en PDF o Word.",
};

export default function GeneradorCvPage() {
  return (
    <CareerToolClient
      toolId="cv"
      icon="CV"
      title="Generador de CV IA"
      description="Crea un curriculum profesional adaptado al puesto, con resumen, experiencia, habilidades y palabras clave."
      placeholder="Pega aqui tu experiencia, estudios, habilidades, puesto objetivo, sector, logros medibles y cualquier informacion importante..."
      processLabel="Generar CV con IA"
      seoTitle="Generador de curriculum con IA"
      seoText="Esta herramienta convierte tu experiencia en un CV claro, profesional y orientado a resultados. Puedes elegir idioma, tono y plantilla para adaptar el documento a ofertas locales o internacionales."
    />
  );
}
