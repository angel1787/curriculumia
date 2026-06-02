import { Metadata } from "next";
import CareerToolClient from "@/components/tools/CareerToolClient";

export const metadata: Metadata = {
  title: "Generador de perfil LinkedIn IA",
  description: "Crea titular, acerca de, extracto profesional y skills para LinkedIn con IA.",
};

export default function PerfilLinkedinPage() {
  return (
    <CareerToolClient
      toolId="linkedin"
      icon="IN"
      title="Generador de perfil LinkedIn"
      description="Convierte tu experiencia en un perfil LinkedIn mas visible, profesional y atractivo para recruiters."
      placeholder="Pega tu experiencia profesional, puesto objetivo, sector, logros, habilidades, tono deseado y tipo de oportunidades que buscas..."
      processLabel="Generar perfil LinkedIn"
      seoTitle="Perfil LinkedIn optimizado con IA"
      seoText="Un buen perfil LinkedIn necesita titular claro, acerca de convincente y palabras clave del sector. CurriculumIA genera una base lista para publicar y ajustar."
    />
  );
}
