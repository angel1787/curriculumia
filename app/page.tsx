import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, Briefcase, Check, ChevronDown, Download, FileText, Languages, SearchCheck, Sparkles, UserRound } from "lucide-react";
import { TOOLS } from "@/lib/types";
import AdBanner from "@/components/ui/AdBanner";

export const metadata: Metadata = {
  title: "CurriculumIA - Generador de CV y cartas con IA",
  description: "Crea CV profesionales, cartas de presentacion, CV ATS y perfiles LinkedIn con IA. Espanol e ingles. Descarga en PDF y Word.",
  keywords: ["generador de cv ia", "curriculum ia", "carta de presentacion ia", "cv ats", "perfil linkedin ia", "resume builder ai"],
  openGraph: {
    title: "CurriculumIA - Generador de CV y cartas con IA",
    description: "CV IA, cartas, ATS y LinkedIn en espanol e ingles. Descarga en PDF y Word.",
    type: "website",
    url: "https://curriculumia.online",
  },
  alternates: { canonical: "https://curriculumia.online" },
};

const benefits = [
  { icon: FileText, title: "CV IA", desc: "Genera resumen, experiencia, habilidades y logros listos para aplicar." },
  { icon: Briefcase, title: "Carta IA", desc: "Cartas de presentacion adaptadas a cada oferta, empresa e idioma." },
  { icon: SearchCheck, title: "CV ATS", desc: "Estructura clara, palabras clave y recomendaciones para filtros automaticos." },
  { icon: UserRound, title: "LinkedIn", desc: "Titular, acerca de, extractos y skills para mejorar tu marca profesional." },
  { icon: Languages, title: "ES / EN", desc: "Pensado para usuarios internacionales, con salida en espanol o ingles." },
  { icon: Download, title: "PDF + Word", desc: "Exporta el resultado para imprimirlo, guardarlo o editarlo en Word." },
];

const steps = [
  { n: "01", title: "Elige herramienta", desc: "CV, carta de presentacion, ATS o perfil LinkedIn." },
  { n: "02", title: "Pega tus datos", desc: "Experiencia, logros, oferta, skills y puesto objetivo." },
  { n: "03", title: "Ajusta estilo", desc: "Selecciona idioma, tono y plantilla visual." },
  { n: "04", title: "Descarga", desc: "Copia, imprime en PDF o descarga en Word." },
];

const templates = [
  { title: "Moderna azul", desc: "Perfecta para tecnologia, producto, marketing y SaaS." },
  { title: "Clasica ejecutiva", desc: "Sobria para finanzas, consultoria, legal y direccion." },
  { title: "Minimal ATS", desc: "Maxima legibilidad para sistemas de seleccion." },
  { title: "Creativa premium", desc: "Diferencial para marca personal, diseno y comunicacion." },
];

const faqs = [
  { q: "Funciona en espanol e ingles?", a: "Si. El usuario puede elegir el idioma antes de generar el documento." },
  { q: "Puedo descargar PDF y Word?", a: "Si. La web incluye exportacion para PDF mediante impresion del navegador y descarga compatible con Word." },
  { q: "Usa IA real?", a: "Si tienes ANTHROPIC_API_KEY en .env.local, el endpoint genera contenido real con Anthropic. Sin clave, muestra una demo para pruebas." },
  { q: "Es compatible con ATS?", a: "La herramienta ATS prioriza estructura clara, palabras clave y secciones reconocibles por sistemas automaticos." },
];

export default function HomePage() {
  return (
    <main>
      <AdBanner id="home-top" size="leaderboard" className="max-w-7xl mx-auto px-4 mt-4" />

      <section className="relative overflow-hidden pt-16 pb-20 px-4 border-b border-surface-100 dark:border-surface-800">
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:44px_44px] opacity-30 dark:opacity-10" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1fr_440px] gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/40 border border-brand-100 dark:border-brand-900 text-brand-600 dark:text-brand-400 text-sm font-medium mb-6 animate-fade-in">
              <Sparkles size={14} />
              CV IA, carta, ATS y LinkedIn
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white leading-[1.05] mb-6 animate-slide-up">
              Crea un{" "}
              <span className="bg-gradient-to-r from-brand-700 to-brand-400 bg-clip-text text-transparent">
                curriculum profesional
              </span>
              <br />en minutos
            </h1>

            <p className="text-lg sm:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed animate-slide-up">
              CurriculumIA genera CV visuales, cartas de presentacion, documentos ATS y perfiles LinkedIn optimizados en espanol o ingles.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 animate-slide-up">
              <Link href="/generador-cv" className="btn-primary text-base px-8 py-3.5">
                <Sparkles size={18} />
                Crear CV gratis
              </Link>
              <a href="#herramientas" className="btn-secondary text-base px-8 py-3.5">
                Ver herramientas
                <ChevronDown size={16} />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400">
              {["ATS friendly", "PDF + Word", "Espanol e ingles"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check size={15} className="text-brand-600" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="card p-5 shadow-card-hover animate-slide-up">
            <div className="rounded-2xl border border-surface-200 dark:border-surface-800 overflow-hidden bg-white dark:bg-surface-900">
              <div className="bg-gradient-to-r from-brand-700 to-brand-500 p-5 text-white">
                <p className="text-sm text-brand-100">Plantilla moderna azul</p>
                <h2 className="font-display text-2xl font-black mt-1">Laura Martin</h2>
                <p className="text-brand-50">Product Manager SaaS</p>
              </div>
              <div className="grid grid-cols-[130px_1fr] min-h-[360px]">
                <aside className="bg-surface-50 dark:bg-surface-950 p-4 border-r border-surface-200 dark:border-surface-800">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">SKILLS</p>
                  {["Roadmap", "Analytics", "Growth", "Leadership"].map((item) => (
                    <span key={item} className="block text-xs text-slate-500 dark:text-slate-400 py-1">{item}</span>
                  ))}
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-5 mb-2">IDIOMAS</p>
                  <span className="block text-xs text-slate-500 dark:text-slate-400 py-1">Espanol</span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400 py-1">English</span>
                </aside>
                <div className="p-5 space-y-5">
                  <section>
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">Resumen</h3>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">Product Manager con 5 anos liderando productos B2B, mejora de conversion del 32% y coordinacion de equipos de diseno, datos e ingenieria.</p>
                  </section>
                  <section>
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">Experiencia</h3>
                    <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
                      <p className="font-semibold text-slate-700 dark:text-slate-300">Senior Product Manager</p>
                      <p>- Lidero roadmap para producto SaaS internacional.</p>
                      <p>- Incremento activacion con experimentos y analitica.</p>
                      <p>- Coordino squads multidisciplinares.</p>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="herramientas" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">Herramientas de empleabilidad IA</h2>
          <p className="text-slate-500 dark:text-slate-400">Una suite completa para busquedas de empleo locales e internacionales</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOOLS.map((tool, i) => (
            <Link key={tool.id} href={tool.slug} className="card p-6 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group" style={{ animationDelay: `${i * 80}ms` }}>
              <div className={`w-12 h-12 rounded-xl ${tool.bgColor} flex items-center justify-center text-sm font-black mb-4 group-hover:scale-105 transition-transform ${tool.color}`}>
                {tool.icon}
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-1.5 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {tool.label}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{tool.description}</p>
              <span className={`inline-flex items-center gap-1.5 text-sm font-medium ${tool.color} group-hover:gap-2.5 transition-all`}>
                Usar herramienta <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <AdBanner id="home-mid" size="leaderboard" className="max-w-7xl mx-auto px-4 mb-20" />

      <section className="bg-surface-50 dark:bg-surface-950 py-20 px-4">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">Funciones pensadas para monetizar</h2>
            <p className="text-slate-500 dark:text-slate-400">Alto volumen de busqueda, usuarios internacionales y upgrades claros</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="card p-5 flex items-start gap-4">
                  <span className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
                    <Icon size={19} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-1">{b.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{b.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">Plantillas visuales premium</h2>
          <p className="text-slate-500 dark:text-slate-400">Disenos claros, modernos y listos para diferentes perfiles profesionales</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {templates.map((template) => (
            <div key={template.title} className="card p-5">
              <div className="h-36 rounded-xl border border-surface-200 dark:border-surface-800 bg-white dark:bg-surface-900 p-3 mb-4">
                <div className="h-8 rounded-lg bg-gradient-to-r from-brand-700 to-brand-400 mb-3" />
                <div className="grid grid-cols-[38%_1fr] gap-2 h-20">
                  <div className="rounded-lg bg-surface-100 dark:bg-surface-800" />
                  <div className="space-y-2">
                    <div className="h-2 rounded bg-surface-200 dark:bg-surface-700" />
                    <div className="h-2 rounded bg-surface-200 dark:bg-surface-700" />
                    <div className="h-2 rounded bg-surface-200 dark:bg-surface-700 w-3/4" />
                  </div>
                </div>
              </div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-1">{template.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{template.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface-50 dark:bg-surface-950 py-20 px-4">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">Como funciona</h2>
            <p className="text-slate-500 dark:text-slate-400">Un flujo simple para crear documentos profesionales con IA</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.n} className="relative">
                {i < steps.length - 1 && <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-brand-200 to-transparent dark:from-brand-800 z-0" />}
                <div className="card p-5 relative z-10">
                  <div className="text-4xl font-display font-black text-brand-100 dark:text-brand-900 mb-3">{s.n}</div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-brand-500 p-10 sm:p-16 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white mb-4">Empieza con tu CV ahora</h2>
          <p className="text-brand-50 text-lg mb-8 max-w-xl mx-auto">Sin registro para probar. Conecta Anthropic y tendras una herramienta IA lista para publicar.</p>
          <Link href="/generador-cv" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-700 font-bold rounded-xl hover:bg-brand-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            <Sparkles size={18} />
            Generar CV IA
          </Link>
        </div>
      </section>

      <section id="faq" className="bg-surface-50 dark:bg-surface-950 py-20 px-4">
        <div className="max-w-3xl mx-auto sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">Preguntas frecuentes</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="card group">
                <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold text-slate-800 dark:text-slate-200 list-none">
                  {faq.q}
                  <ChevronDown size={18} className="text-slate-400 group-open:rotate-180 transition-transform duration-200" />
                </summary>
                <div className="px-5 pb-5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-surface-100 dark:border-surface-800 pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <AdBanner id="home-final" size="leaderboard" className="max-w-7xl mx-auto px-4 my-10" />
    </main>
  );
}
