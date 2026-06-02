import { CareerLanguage, CareerTone, ResumeTemplate, ToolId } from "./types";

interface CareerPromptInput {
  text: string;
  tool: ToolId;
  language: CareerLanguage;
  tone: CareerTone;
  template: ResumeTemplate;
}

const languageInstruction: Record<CareerLanguage, string> = {
  es: "Escribe todo en espanol profesional, claro y natural.",
  en: "Write everything in polished professional English.",
};

const toneInstruction: Record<CareerTone, string> = {
  profesional: "Usa un tono profesional, directo y orientado a resultados.",
  ejecutivo: "Usa un tono ejecutivo, estrategico y senior.",
  natural: "Usa un tono cercano, humano y convincente, sin sonar exagerado.",
  creativo: "Usa un tono dinamico y memorable, manteniendo credibilidad profesional.",
};

const templateInstruction: Record<ResumeTemplate, string> = {
  moderna: "Prioriza un estilo moderno, con resumen potente, logros medibles y secciones escaneables.",
  clasica: "Prioriza un estilo clasico, sobrio, formal y muy ordenado.",
  minimalista: "Prioriza un estilo minimalista y compatible con ATS, sin elementos innecesarios.",
  creativa: "Prioriza un estilo creativo premium, con diferenciacion clara y lenguaje energico.",
};

const toolInstruction: Record<ToolId, string> = {
  cv: `Crea un curriculum completo y profesional.
Incluye estas secciones:
- Nombre y titular profesional si se deducen
- Resumen profesional
- Experiencia con bullets orientados a logros
- Habilidades tecnicas y blandas
- Educacion o certificaciones si aparecen
- Palabras clave recomendadas para el puesto`,
  carta: `Crea una carta de presentacion personalizada.
Incluye:
- Saludo profesional
- Primer parrafo con interes por el puesto
- Segundo parrafo con experiencia y logros relevantes
- Tercer parrafo conectando valor para la empresa
- Cierre con llamada a entrevista`,
  ats: `Optimiza el contenido para un CV compatible con ATS.
Incluye:
- Titular objetivo
- Resumen ATS
- Lista de palabras clave
- Experiencia reformulada con verbos de accion
- Secciones recomendadas
- Errores a evitar`,
  linkedin: `Crea un perfil LinkedIn optimizado.
Incluye:
- Titular profesional
- Acerca de
- Extracto de experiencia
- Skills recomendadas
- Banner/tagline sugerido
- Mensaje corto para recruiters`,
};

export function getCareerPrompt({ text, tool, language, tone, template }: CareerPromptInput): string {
  return `Eres un experto internacional en empleabilidad, seleccion de personal, CV ATS, marca profesional y copywriting para candidaturas.

TAREA:
${toolInstruction[tool]}

IDIOMA:
${languageInstruction[language]}

TONO:
${toneInstruction[tone]}

PLANTILLA / ESTILO:
${templateInstruction[template]}

REGLAS:
- No inventes empresas, titulos, fechas, estudios ni certificaciones que no aparezcan en la informacion del usuario.
- Si falta un dato, escribe una version util sin ese dato o marca el campo como "Por completar".
- Convierte responsabilidades en logros siempre que sea posible.
- Usa bullets concretos, verbos de accion y palabras clave relevantes.
- Evita frases genericas como "soy una persona proactiva" si no aportan valor.
- El resultado debe estar listo para copiar en un CV, carta, ATS o LinkedIn.
- No incluyas explicaciones sobre lo que hiciste.

INFORMACION DEL USUARIO:
${text}

Responde unicamente con el documento final, con titulos claros y formato limpio.`;
}
