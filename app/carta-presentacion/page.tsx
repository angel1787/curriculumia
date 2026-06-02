import { Metadata } from "next";
import CareerToolClient from "@/components/tools/CareerToolClient";

export const metadata: Metadata = {
  title: "Generador de cartas de presentacion IA",
  description: "Genera cartas de presentacion personalizadas con IA para ofertas de empleo en espanol o ingles.",
};

export default function CartaPresentacionPage() {
  return (
    <CareerToolClient
      toolId="carta"
      icon="CP"
      title="Carta de presentacion IA"
      description="Genera una carta personalizada para una empresa, puesto u oferta concreta en segundos."
      placeholder="Pega tu CV resumido, la oferta de empleo, nombre de la empresa, puesto objetivo y los logros que quieres destacar..."
      processLabel="Generar carta"
      seoTitle="Carta de presentacion personalizada"
      seoText="Una buena carta conecta tu experiencia con las necesidades de la empresa. CurriculumIA genera una version clara, persuasiva y lista para enviar."
    />
  );
}
