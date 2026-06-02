import Link from "next/link";
import { FileText, Heart } from "lucide-react";
import { TOOLS } from "@/lib/types";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-surface-50 dark:bg-surface-950 border-t border-surface-200 dark:border-surface-800 mt-20">
      <div className="adsense-banner max-w-7xl mx-auto px-4 my-6 rounded-xl" id="adsense-footer">
        <span className="text-surface-400 text-xs">Espacio publicitario</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <FileText size={14} className="text-white" />
              </div>
              <span className="font-display font-bold text-slate-900 dark:text-white">
                Curriculum<span className="text-brand-600">IA</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Herramientas de IA para crear CV, cartas, documentos ATS y perfiles LinkedIn en espanol e ingles.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-4 text-sm">Herramientas</h3>
            <ul className="space-y-2">
              {TOOLS.map((tool) => (
                <li key={tool.id}>
                  <Link href={tool.slug} className="text-sm text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 transition-colors">
                    {tool.icon} {tool.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-4 text-sm">Legal</h3>
            <ul className="space-y-2">
              {["Privacidad", "Terminos de uso", "Cookies"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-4 text-sm">Otras webs</h3>
            <ul className="space-y-2">
              <li>
                <a href="https://aihumanizer.online" className="text-sm text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 transition-colors">
                  AI Humanizer
                </a>
              </li>
              <li>
                <Link href="#faq" className="text-sm text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-surface-200 dark:border-surface-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400 dark:text-slate-500">&copy; {year} CurriculumIA. Todos los derechos reservados.</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
            Hecho con <Heart size={12} className="text-rose-400" /> para candidatos internacionales
          </p>
        </div>
      </div>
    </footer>
  );
}
