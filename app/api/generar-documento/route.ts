import { NextRequest, NextResponse } from "next/server";
import { callAnthropic, hasAnthropicKey } from "@/lib/anthropic";
import { CareerLanguage, CareerTone, ResumeTemplate, ToolId } from "@/lib/types";

const validTools: ToolId[] = ["cv", "carta", "ats", "linkedin"];
const validLanguages: CareerLanguage[] = ["es", "en"];
const validTones: CareerTone[] = ["profesional", "ejecutivo", "natural", "creativo"];
const validTemplates: ResumeTemplate[] = ["moderna", "clasica", "minimalista", "creativa"];

function getCvJsonPrompt(text: string, language: CareerLanguage, tone: CareerTone, template: ResumeTemplate): string {
  const lang = language === "es" ? "español profesional" : "professional English";
  const toneDesc: Record<CareerTone, string> = {
    profesional: "tono profesional, directo y orientado a resultados",
    ejecutivo: "tono ejecutivo, estratégico y senior",
    natural: "tono cercano, humano y convincente",
    creativo: "tono dinámico y memorable con credibilidad profesional",
  };
  return `Eres un experto internacional en CVs y empleabilidad. Analiza la información del usuario y devuelve un JSON estructurado.

REGLAS CRÍTICAS:
- Responde ÚNICAMENTE con JSON válido, sin explicaciones, sin markdown, sin backticks.
- No inventes datos que no aparezcan en la información del usuario.
- Si falta un dato, usa null o array vacío.
- Usa ${lang}.
- Usa ${toneDesc[tone]}.
- Orienta los bullets a logros medibles cuando sea posible.
- Usa verbos de acción fuertes.

INFORMACIÓN DEL USUARIO:
${text}

Devuelve exactamente este JSON (rellena con los datos reales del usuario):
{
  "nombre": "Nombre Apellido o null",
  "titular": "Titular profesional potente de 1 línea",
  "email": "email@ejemplo.com o null",
  "telefono": "+34 600 000 000 o null",
  "ubicacion": "Ciudad, País o null",
  "linkedin": "linkedin.com/in/perfil o null",
  "resumen": "Párrafo de resumen profesional de 3-4 líneas potente y orientado al puesto",
  "experiencia": [
    {
      "empresa": "Nombre Empresa",
      "puesto": "Cargo / Rol",
      "periodo": "Ene 2022 - Presente",
      "logros": ["Logro 1 con impacto medible", "Logro 2", "Logro 3"]
    }
  ],
  "educacion": [
    {
      "institucion": "Universidad o Centro",
      "titulo": "Grado / Máster / Certificación",
      "periodo": "2015 - 2019"
    }
  ],
  "habilidades": {
    "tecnicas": ["Skill 1", "Skill 2", "Skill 3"],
    "blandas": ["Skill 1", "Skill 2", "Skill 3"],
    "idiomas": ["Español nativo", "Inglés B2"]
  },
  "keywords": ["palabra clave 1", "palabra clave 2", "palabra clave 3", "palabra clave 4", "palabra clave 5"]
}`;
}

function getTextPrompt(text: string, tool: ToolId, language: CareerLanguage, tone: CareerTone): string {
  const lang = language === "es" ? "español profesional" : "professional English";
  const toneDesc: Record<CareerTone, string> = {
    profesional: "tono profesional, directo",
    ejecutivo: "tono ejecutivo, estratégico",
    natural: "tono cercano y humano",
    creativo: "tono dinámico y memorable",
  };

  const taskMap: Record<string, string> = {
    carta: `Crea una carta de presentación personalizada en ${lang} con ${toneDesc[tone]}. Incluye: saludo profesional, interés por el puesto, experiencia y logros relevantes, valor para la empresa, cierre con llamada a entrevista.`,
    ats: `Crea un CV optimizado para ATS en ${lang} con ${toneDesc[tone]}. Incluye: titular objetivo, resumen ATS, lista de palabras clave, experiencia con verbos de acción, secciones recomendadas, errores a evitar.`,
    linkedin: `Crea un perfil LinkedIn optimizado en ${lang} con ${toneDesc[tone]}. Incluye: titular profesional, sección "Acerca de", extracto de experiencia, skills recomendadas, banner/tagline sugerido, mensaje corto para recruiters.`,
  };

  return `Eres un experto en empleabilidad y marca profesional.

TAREA: ${taskMap[tool]}

REGLAS:
- No inventes datos que no aparezcan en la información del usuario.
- Convierte responsabilidades en logros cuando sea posible.
- El resultado debe estar listo para usar directamente.
- No incluyas explicaciones sobre lo que hiciste.

INFORMACIÓN DEL USUARIO:
${text}

Responde únicamente con el documento final, con títulos claros y formato limpio.`;
}

const demoCV = {
  nombre: "Ana García López",
  titular: "Product Manager · SaaS & Growth · 8 años de experiencia",
  email: "ana.garcia@email.com",
  telefono: "+34 600 123 456",
  ubicacion: "Madrid, España",
  linkedin: "linkedin.com/in/anagarcia",
  resumen: "Product Manager con 8 años de experiencia liderando productos digitales en entornos SaaS B2B. Especializada en growth, métricas de retención y equipos ágiles. He lanzado productos usados por más de 200.000 usuarios y liderado equipos de hasta 12 personas.",
  experiencia: [
    {
      empresa: "TechCorp España",
      puesto: "Senior Product Manager",
      periodo: "Ene 2021 - Presente",
      logros: [
        "Reduje el churn en un 23% en 12 meses mediante rediseño del onboarding y análisis de cohortes",
        "Lancé 3 nuevas funcionalidades que aumentaron el NPS de 34 a 61 puntos",
        "Lideré equipo de 8 personas (dev, diseño, datos) con metodología Scrum"
      ]
    },
    {
      empresa: "StartupXYZ",
      puesto: "Product Manager",
      periodo: "Mar 2018 - Dic 2020",
      logros: [
        "Construí el roadmap del producto desde 0 hasta 50.000 usuarios activos mensuales",
        "Implementé sistema de A/B testing que mejoró la conversión un 18%",
        "Coordiné con stakeholders de ventas, marketing y CS para alinear prioridades"
      ]
    }
  ],
  educacion: [
    {
      institucion: "Universidad Complutense de Madrid",
      titulo: "Grado en Administración y Dirección de Empresas",
      periodo: "2011 - 2015"
    },
    {
      institucion: "IE Business School",
      titulo: "Máster en Product Management",
      periodo: "2016 - 2017"
    }
  ],
  habilidades: {
    tecnicas: ["Jira", "Figma", "Mixpanel", "SQL", "Google Analytics", "Amplitude"],
    blandas: ["Liderazgo", "Comunicación", "Resolución de problemas", "Pensamiento estratégico"],
    idiomas: ["Español nativo", "Inglés C1", "Francés A2"]
  },
  keywords: ["Product Management", "SaaS", "Growth", "Agile", "Scrum", "KPIs", "OKRs", "Roadmap", "A/B Testing", "Retención"]
};

export async function POST(req: NextRequest) {
  try {
    const {
      text,
      tool = "cv",
      language = "es",
      tone = "profesional",
      template = "moderna",
    } = await req.json();

    if (!text || text.trim().length < 30) {
      return NextResponse.json({ error: "Añade al menos 30 caracteres sobre tu experiencia." }, { status: 400 });
    }
    if (text.length > 9000) {
      return NextResponse.json({ error: "Máximo 9000 caracteres." }, { status: 400 });
    }

    const safeTool = validTools.includes(tool) ? tool : "cv";
    const safeLanguage = validLanguages.includes(language) ? language : "es";
    const safeTone = validTones.includes(tone) ? tone : "profesional";
    const safeTemplate = validTemplates.includes(template) ? template : "moderna";

    if (hasAnthropicKey()) {
      if (safeTool === "cv") {
        const prompt = getCvJsonPrompt(text, safeLanguage, safeTone, safeTemplate);
        const raw = await callAnthropic(prompt, 3200);
        let cvData;
        try {
          const clean = raw.replace(/```json|```/g, "").trim();
          cvData = JSON.parse(clean);
        } catch {
          return NextResponse.json({ output: raw, type: "text" });
        }
        return NextResponse.json({ output: cvData, type: "cv", template: safeTemplate });
      } else {
        const prompt = getTextPrompt(text, safeTool, safeLanguage, safeTone);
        const output = await callAnthropic(prompt, 3200);
        return NextResponse.json({ output, type: "text" });
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 800));

    if (safeTool === "cv") {
      return NextResponse.json({
        output: demoCV,
        type: "cv",
        template: safeTemplate,
        demo: true,
      });
    }

    const demoText = safeLanguage === "en"
      ? `DEMO — Add ANTHROPIC_API_KEY in .env.local to generate real content.\n\nPROFESSIONAL SUMMARY\nResults-driven professional with experience aligned to the target role.\n\nKEY ACHIEVEMENTS\n- Delivered measurable impact through focused execution.\n- Collaborated with cross-functional teams to achieve goals.\n\nSOURCE\n${text}`
      : `DEMO — Añade ANTHROPIC_API_KEY en .env.local para generar contenido real.\n\nRESUMEN PROFESIONAL\nProfesional orientado a resultados con experiencia relevante para el puesto.\n\nLOGROS CLAVE\n- Generó impacto medible mediante ejecución enfocada.\n- Colaboró con equipos multidisciplinares para alcanzar objetivos.\n\nINFORMACIÓN BASE\n${text}`;

    return NextResponse.json({ output: demoText, type: "text", demo: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[/api/generar-documento]", msg);
    return NextResponse.json({ error: `Error: ${msg}` }, { status: 500 });
  }
}
