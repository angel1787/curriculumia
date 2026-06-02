"use client";

import { useState, useRef } from "react";
import type { ReactNode } from "react";
import { Sparkles, AlertCircle, FileDown, FileText, Upload, X, User } from "lucide-react";
import LoadingDots from "@/components/ui/LoadingDots";
import CopyButton from "@/components/ui/CopyButton";
import WordCounter from "@/components/ui/WordCounter";
import { addToHistory } from "@/lib/history";
import { ToolId, ResumeTemplate } from "@/lib/types";
import { renderCvTemplate, type CvData } from "./CvTemplates";

interface TextProcessorProps {
  toolId: ToolId;
  apiEndpoint: string;
  placeholder?: string;
  processLabel?: string;
  loadingLabel?: string;
  maxChars?: number;
  extraOptions?: ReactNode;
  getExtraBody?: () => Record<string, string>;
}

export default function TextProcessor({
  toolId,
  apiEndpoint,
  placeholder = "Pega o escribe tu información aquí...",
  processLabel = "Generar",
  loadingLabel = "Generando",
  maxChars = 9000,
  extraOptions,
  getExtraBody,
}: TextProcessorProps) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string | CvData>("");
  const [outputType, setOutputType] = useState<"text" | "cv">("text");
  const [currentTemplate, setCurrentTemplate] = useState<ResumeTemplate>("moderna");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fotoUrl, setFotoUrl] = useState<string | null>(null);
  const cvRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleProcess() {
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setOutput("");

    try {
      const body = { text: input, ...(getExtraBody?.() || {}) };
      const res = await fetch(apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        if (data.type === "cv" && typeof data.output === "object") {
          const cvData: CvData = { ...data.output, foto: fotoUrl };
          setOutput(cvData);
          setOutputType("cv");
          setCurrentTemplate(data.template || "moderna");
          addToHistory({ tool: toolId, input, output: JSON.stringify(data.output), options: getExtraBody?.() });
        } else {
          const result = data.output || JSON.stringify(data);
          setOutput(result);
          setOutputType("text");
          addToHistory({ tool: toolId, input, output: result, options: getExtraBody?.() });
        }
      }
    } catch {
      setError("Error de conexión. Por favor, inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  function handleFotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setFotoUrl(ev.target?.result as string);
    reader.readAsDataURL(file);
  }

  async function downloadPdf() {
    if (!cvRef.current) return;
    const { default: html2canvas } = await import("html2canvas");
    const { default: jsPDF } = await import("jspdf");

    const el = cvRef.current;
    const scrollHeight = el.scrollHeight;
    const pageHeightPx = (scrollHeight * 210) / 595; // A4 ratio approximation

    const canvas = await html2canvas(el, {
      scale: 2.5,
      useCORS: true,
      allowTaint: true,
      width: el.offsetWidth,
      height: scrollHeight,
      windowWidth: el.offsetWidth,
      logging: false,
    });

    const imgData = canvas.toDataURL("image/png", 1.0);
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const pdfWidth = 210;
    const pdfHeight = 297;
    const imgWidthPx = canvas.width;
    const imgHeightPx = canvas.height;
    const ratio = pdfWidth / (imgWidthPx / 2.5);
    const imgHeightMm = (imgHeightPx / 2.5) * ratio;

    let yOffset = 0;
    let pageNum = 0;
    while (yOffset < imgHeightMm) {
      if (pageNum > 0) pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, -yOffset, pdfWidth, imgHeightMm);
      yOffset += pdfHeight;
      pageNum++;
    }

    pdf.save("curriculumia-cv.pdf");
  }

  function downloadWord() {
    const text = typeof output === "string" ? output : JSON.stringify(output, null, 2);
    const escaped = text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>CurriculumIA</title></head><body><pre style="font-family:Arial,sans-serif;white-space:pre-wrap;line-height:1.55">${escaped}</pre></body></html>`;
    const blob = new Blob([html], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "curriculumia-documento.doc";
    a.click();
    URL.revokeObjectURL(url);
  }

  const isCvOutput = outputType === "cv" && typeof output === "object" && output !== null;

  return (
    <div className="space-y-4 animate-slide-up">
      {/* Input */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Información de entrada</label>
          {input && (
            <button
              onClick={() => { setInput(""); setOutput(""); setError(""); setFotoUrl(null); }}
              className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
            >
              Limpiar
            </button>
          )}
        </div>
        <textarea
          className="textarea-main"
          placeholder={placeholder}
          value={input}
          onChange={(e) => setInput(e.target.value.slice(0, maxChars))}
          rows={8}
        />
        <div className="flex items-center justify-between mt-2">
          <WordCounter text={input} maxChars={maxChars} />
        </div>
      </div>

      {/* Foto de perfil (solo para CV) */}
      {toolId === "cv" && (
        <div className="card p-4">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Foto de perfil (opcional)</p>
          <div className="flex items-center gap-4">
            {fotoUrl ? (
              <div className="relative">
                <img src={fotoUrl} alt="Foto" className="w-16 h-16 rounded-full object-cover border-2 border-brand-500" />
                <button
                  onClick={() => setFotoUrl(null)}
                  className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center"
                  type="button"
                >
                  <X size={10} />
                </button>
              </div>
            ) : (
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center bg-slate-50 dark:bg-slate-800">
                <User size={24} className="text-slate-400" />
              </div>
            )}
            <div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-secondary px-4 py-2 text-sm flex items-center gap-2"
              >
                <Upload size={14} />
                {fotoUrl ? "Cambiar foto" : "Subir foto"}
              </button>
              <p className="text-xs text-slate-400 mt-1">JPG, PNG · Aparece en la plantilla visual</p>
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFotoUpload} className="hidden" />
          </div>
        </div>
      )}

      {extraOptions && <div className="card p-4">{extraOptions}</div>}

      <button
        onClick={handleProcess}
        disabled={loading || !input.trim()}
        className="btn-primary w-full justify-center py-3.5 text-base"
      >
        <Sparkles size={18} />
        {loading ? `${loadingLabel}...` : processLabel}
      </button>

      {error && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm animate-fade-in">
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading && (
        <div className="card p-6">
          <LoadingDots label={loadingLabel} />
        </div>
      )}

      {/* Output */}
      {!loading && output && (
        <div className="card p-5 animate-slide-up">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {isCvOutput ? "Tu CV visual" : "Resultado"}
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {isCvOutput && (
                <button onClick={downloadPdf} className="btn-secondary px-3 py-2 text-sm" type="button">
                  <FileDown size={15} />
                  Descargar PDF
                </button>
              )}
              {!isCvOutput && (
                <>
                  <button onClick={downloadPdf} className="btn-secondary px-3 py-2 text-sm" type="button">
                    <FileDown size={15} />
                    PDF
                  </button>
                  <button onClick={downloadWord} className="btn-secondary px-3 py-2 text-sm" type="button">
                    <FileText size={15} />
                    Word
                  </button>
                  <CopyButton text={output as string} />
                </>
              )}
            </div>
          </div>

          {isCvOutput ? (
            <div className="overflow-auto rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
              <div ref={cvRef} style={{ width: "794px", margin: "0 auto" }}>
                {renderCvTemplate(output as CvData, currentTemplate)}
              </div>
            </div>
          ) : (
            <div ref={cvRef} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
              <div className="p-4 bg-slate-700 text-white">
                <h1 className="text-lg font-bold">Resultado generado por CurriculumIA</h1>
              </div>
              <div className="p-6 whitespace-pre-wrap font-mono text-sm leading-relaxed">{output as string}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
