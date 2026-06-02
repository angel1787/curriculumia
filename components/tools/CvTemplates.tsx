"use client";

import { ResumeTemplate } from "@/lib/types";

export interface CvData {
  nombre?: string | null;
  titular?: string | null;
  email?: string | null;
  telefono?: string | null;
  ubicacion?: string | null;
  linkedin?: string | null;
  resumen?: string | null;
  experiencia?: Array<{
    empresa: string;
    puesto: string;
    periodo: string;
    logros: string[];
  }>;
  educacion?: Array<{
    institucion: string;
    titulo: string;
    periodo: string;
  }>;
  habilidades?: {
    tecnicas?: string[];
    blandas?: string[];
    idiomas?: string[];
  };
  keywords?: string[];
  foto?: string | null;
}

// ─────────────────────────────────────────────
// PLANTILLA MODERNA (azul corporativo)
// ─────────────────────────────────────────────
export function TemplateModerna({ data }: { data: CvData }) {
  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", background: "#fff", color: "#1e293b", minHeight: "297mm", width: "210mm", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)", color: "#fff", padding: "36px 40px 28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          {data.foto && (
            <img src={data.foto} alt="Foto" style={{ width: 90, height: 90, borderRadius: "50%", objectFit: "cover", border: "3px solid rgba(255,255,255,0.4)", flexShrink: 0 }} />
          )}
          <div style={{ flex: 1 }}>
            <h1 style={{ margin: "0 0 6px", fontSize: "28px", fontWeight: 700, letterSpacing: "-0.5px" }}>{data.nombre || "Tu Nombre"}</h1>
            <p style={{ margin: "0 0 14px", fontSize: "15px", opacity: 0.9, fontWeight: 500 }}>{data.titular || "Titular Profesional"}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", fontSize: "12px", opacity: 0.85 }}>
              {data.email && <span>✉ {data.email}</span>}
              {data.telefono && <span>📞 {data.telefono}</span>}
              {data.ubicacion && <span>📍 {data.ubicacion}</span>}
              {data.linkedin && <span>🔗 {data.linkedin}</span>}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", minHeight: "calc(297mm - 140px)" }}>
        {/* Sidebar */}
        <div style={{ width: "200px", flexShrink: 0, background: "#f1f5f9", padding: "28px 20px" }}>
          {/* Habilidades técnicas */}
          {data.habilidades?.tecnicas && data.habilidades.tecnicas.length > 0 && (
            <div style={{ marginBottom: "24px" }}>
              <h3 style={{ margin: "0 0 10px", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#1e40af" }}>Habilidades</h3>
              {data.habilidades.tecnicas.map((s, i) => (
                <div key={i} style={{ marginBottom: "6px" }}>
                  <div style={{ fontSize: "12px", color: "#334155", marginBottom: "3px" }}>{s}</div>
                  <div style={{ height: "4px", background: "#e2e8f0", borderRadius: "2px" }}>
                    <div style={{ height: "100%", width: `${75 + (i % 3) * 8}%`, background: "#3b82f6", borderRadius: "2px" }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Soft skills */}
          {data.habilidades?.blandas && data.habilidades.blandas.length > 0 && (
            <div style={{ marginBottom: "24px" }}>
              <h3 style={{ margin: "0 0 10px", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#1e40af" }}>Competencias</h3>
              {data.habilidades.blandas.map((s, i) => (
                <div key={i} style={{ fontSize: "12px", color: "#475569", padding: "3px 0", borderBottom: "1px solid #e2e8f0" }}>{s}</div>
              ))}
            </div>
          )}

          {/* Idiomas */}
          {data.habilidades?.idiomas && data.habilidades.idiomas.length > 0 && (
            <div style={{ marginBottom: "24px" }}>
              <h3 style={{ margin: "0 0 10px", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#1e40af" }}>Idiomas</h3>
              {data.habilidades.idiomas.map((s, i) => (
                <div key={i} style={{ fontSize: "12px", color: "#475569", padding: "3px 0" }}>{s}</div>
              ))}
            </div>
          )}

          {/* Keywords */}
          {data.keywords && data.keywords.length > 0 && (
            <div>
              <h3 style={{ margin: "0 0 10px", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#1e40af" }}>Keywords</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                {data.keywords.slice(0, 8).map((k, i) => (
                  <span key={i} style={{ fontSize: "10px", background: "#dbeafe", color: "#1e40af", borderRadius: "3px", padding: "2px 6px" }}>{k}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main content */}
        <div style={{ flex: 1, padding: "28px 32px" }}>
          {/* Resumen */}
          {data.resumen && (
            <div style={{ marginBottom: "28px" }}>
              <SectionTitle color="#1e40af">Resumen Profesional</SectionTitle>
              <p style={{ margin: 0, fontSize: "13px", lineHeight: "1.7", color: "#374151" }}>{data.resumen}</p>
            </div>
          )}

          {/* Experiencia */}
          {data.experiencia && data.experiencia.length > 0 && (
            <div style={{ marginBottom: "28px" }}>
              <SectionTitle color="#1e40af">Experiencia</SectionTitle>
              {data.experiencia.map((exp, i) => (
                <div key={i} style={{ marginBottom: "18px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "4px" }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "14px", color: "#1e293b" }}>{exp.puesto}</div>
                      <div style={{ fontSize: "13px", color: "#3b82f6", fontWeight: 600 }}>{exp.empresa}</div>
                    </div>
                    <div style={{ fontSize: "11px", color: "#64748b", background: "#f1f5f9", padding: "3px 10px", borderRadius: "12px", whiteSpace: "nowrap" }}>{exp.periodo}</div>
                  </div>
                  <ul style={{ margin: "6px 0 0", paddingLeft: "16px" }}>
                    {exp.logros.map((l, j) => (
                      <li key={j} style={{ fontSize: "12.5px", color: "#374151", marginBottom: "3px", lineHeight: "1.5" }}>{l}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Educación */}
          {data.educacion && data.educacion.length > 0 && (
            <div>
              <SectionTitle color="#1e40af">Educación</SectionTitle>
              {data.educacion.map((edu, i) => (
                <div key={i} style={{ marginBottom: "12px", display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "13px", color: "#1e293b" }}>{edu.titulo}</div>
                    <div style={{ fontSize: "12px", color: "#64748b" }}>{edu.institucion}</div>
                  </div>
                  <div style={{ fontSize: "11px", color: "#64748b", whiteSpace: "nowrap" }}>{edu.periodo}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PLANTILLA CLÁSICA (negro y gris)
// ─────────────────────────────────────────────
export function TemplateClasica({ data }: { data: CvData }) {
  return (
    <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", background: "#fff", color: "#111", minHeight: "297mm", width: "210mm", margin: "0 auto", padding: "40px 48px" }}>
      {/* Header */}
      <div style={{ textAlign: "center", borderBottom: "2px solid #111", paddingBottom: "20px", marginBottom: "24px" }}>
        {data.foto && (
          <img src={data.foto} alt="Foto" style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover", border: "2px solid #111", marginBottom: 12 }} />
        )}
        <h1 style={{ margin: "0 0 6px", fontSize: "26px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase" }}>{data.nombre || "Tu Nombre"}</h1>
        <p style={{ margin: "0 0 12px", fontSize: "14px", color: "#555", fontStyle: "italic" }}>{data.titular || "Titular Profesional"}</p>
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "20px", fontSize: "12px", color: "#555" }}>
          {data.email && <span>{data.email}</span>}
          {data.telefono && <span>{data.telefono}</span>}
          {data.ubicacion && <span>{data.ubicacion}</span>}
          {data.linkedin && <span>{data.linkedin}</span>}
        </div>
      </div>

      {/* Resumen */}
      {data.resumen && (
        <div style={{ marginBottom: "24px" }}>
          <ClassicTitle>Perfil Profesional</ClassicTitle>
          <p style={{ margin: 0, fontSize: "13px", lineHeight: "1.8", color: "#333", textAlign: "justify" }}>{data.resumen}</p>
        </div>
      )}

      {/* Experiencia */}
      {data.experiencia && data.experiencia.length > 0 && (
        <div style={{ marginBottom: "24px" }}>
          <ClassicTitle>Experiencia Profesional</ClassicTitle>
          {data.experiencia.map((exp, i) => (
            <div key={i} style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <strong style={{ fontSize: "14px" }}>{exp.puesto}</strong>
                <span style={{ fontSize: "12px", color: "#555" }}>{exp.periodo}</span>
              </div>
              <div style={{ fontSize: "13px", color: "#555", fontStyle: "italic", marginBottom: "6px" }}>{exp.empresa}</div>
              <ul style={{ margin: 0, paddingLeft: "18px" }}>
                {exp.logros.map((l, j) => (
                  <li key={j} style={{ fontSize: "12.5px", marginBottom: "3px", lineHeight: "1.6" }}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Two-column bottom */}
      <div style={{ display: "flex", gap: "40px" }}>
        {/* Educación */}
        {data.educacion && data.educacion.length > 0 && (
          <div style={{ flex: 1 }}>
            <ClassicTitle>Formación</ClassicTitle>
            {data.educacion.map((edu, i) => (
              <div key={i} style={{ marginBottom: "10px" }}>
                <div style={{ fontWeight: 700, fontSize: "13px" }}>{edu.titulo}</div>
                <div style={{ fontSize: "12px", color: "#555" }}>{edu.institucion} · {edu.periodo}</div>
              </div>
            ))}
          </div>
        )}

        {/* Habilidades */}
        <div style={{ flex: 1 }}>
          {data.habilidades?.tecnicas && data.habilidades.tecnicas.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <ClassicTitle>Habilidades</ClassicTitle>
              <div style={{ fontSize: "12.5px", color: "#333", lineHeight: "1.8" }}>
                {data.habilidades.tecnicas.join(" · ")}
              </div>
            </div>
          )}
          {data.habilidades?.idiomas && data.habilidades.idiomas.length > 0 && (
            <div>
              <ClassicTitle>Idiomas</ClassicTitle>
              {data.habilidades.idiomas.map((l, i) => (
                <div key={i} style={{ fontSize: "12.5px" }}>{l}</div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PLANTILLA MINIMALISTA (ATS-friendly)
// ─────────────────────────────────────────────
export function TemplateMinimalista({ data }: { data: CvData }) {
  return (
    <div style={{ fontFamily: "'Arial', sans-serif", background: "#fff", color: "#111", minHeight: "297mm", width: "210mm", margin: "0 auto", padding: "36px 44px" }}>
      {/* Header */}
      <div style={{ marginBottom: "20px" }}>
        <h1 style={{ margin: "0 0 4px", fontSize: "24px", fontWeight: 700 }}>{data.nombre || "Tu Nombre"}</h1>
        <p style={{ margin: "0 0 10px", fontSize: "14px", color: "#444" }}>{data.titular || "Titular"}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", fontSize: "12px", color: "#555" }}>
          {data.email && <span>{data.email}</span>}
          {data.telefono && <span>{data.telefono}</span>}
          {data.ubicacion && <span>{data.ubicacion}</span>}
          {data.linkedin && <span>{data.linkedin}</span>}
        </div>
        <hr style={{ border: "none", borderTop: "1px solid #111", margin: "14px 0 0" }} />
      </div>

      {/* Resumen */}
      {data.resumen && (
        <div style={{ marginBottom: "18px" }}>
          <MinTitle>RESUMEN</MinTitle>
          <p style={{ margin: 0, fontSize: "12.5px", lineHeight: "1.7" }}>{data.resumen}</p>
        </div>
      )}

      {/* Experiencia */}
      {data.experiencia && data.experiencia.length > 0 && (
        <div style={{ marginBottom: "18px" }}>
          <MinTitle>EXPERIENCIA</MinTitle>
          {data.experiencia.map((exp, i) => (
            <div key={i} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, fontSize: "13px" }}>{exp.puesto} — {exp.empresa}</span>
                <span style={{ fontSize: "12px", color: "#555" }}>{exp.periodo}</span>
              </div>
              <ul style={{ margin: "4px 0 0", paddingLeft: "16px" }}>
                {exp.logros.map((l, j) => (
                  <li key={j} style={{ fontSize: "12px", marginBottom: "2px", lineHeight: "1.5" }}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Educación */}
      {data.educacion && data.educacion.length > 0 && (
        <div style={{ marginBottom: "18px" }}>
          <MinTitle>EDUCACIÓN</MinTitle>
          {data.educacion.map((edu, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <span style={{ fontSize: "12.5px" }}><strong>{edu.titulo}</strong> · {edu.institucion}</span>
              <span style={{ fontSize: "12px", color: "#555" }}>{edu.periodo}</span>
            </div>
          ))}
        </div>
      )}

      {/* Skills en una línea */}
      {data.habilidades && (
        <div style={{ marginBottom: "18px" }}>
          <MinTitle>HABILIDADES</MinTitle>
          {data.habilidades.tecnicas && <p style={{ margin: "0 0 4px", fontSize: "12px" }}><strong>Técnicas:</strong> {data.habilidades.tecnicas.join(", ")}</p>}
          {data.habilidades.blandas && <p style={{ margin: "0 0 4px", fontSize: "12px" }}><strong>Competencias:</strong> {data.habilidades.blandas.join(", ")}</p>}
          {data.habilidades.idiomas && <p style={{ margin: 0, fontSize: "12px" }}><strong>Idiomas:</strong> {data.habilidades.idiomas.join(", ")}</p>}
        </div>
      )}

      {/* Keywords */}
      {data.keywords && data.keywords.length > 0 && (
        <div>
          <MinTitle>PALABRAS CLAVE ATS</MinTitle>
          <p style={{ margin: 0, fontSize: "12px", color: "#333" }}>{data.keywords.join(" | ")}</p>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// PLANTILLA CREATIVA (acento verde/negro)
// ─────────────────────────────────────────────
export function TemplateCreativa({ data }: { data: CvData }) {
  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", background: "#0f172a", color: "#f8fafc", minHeight: "297mm", width: "210mm", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ background: "#0f172a", padding: "36px 40px 28px", borderBottom: "3px solid #22c55e" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {data.foto && (
            <img src={data.foto} alt="Foto" style={{ width: 90, height: 90, borderRadius: "12px", objectFit: "cover", border: "2px solid #22c55e", flexShrink: 0 }} />
          )}
          <div>
            <h1 style={{ margin: "0 0 6px", fontSize: "28px", fontWeight: 800, letterSpacing: "-0.5px" }}>{data.nombre || "Tu Nombre"}</h1>
            <p style={{ margin: "0 0 12px", fontSize: "14px", color: "#22c55e", fontWeight: 600 }}>{data.titular || "Titular"}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", fontSize: "11px", color: "#94a3b8" }}>
              {data.email && <span>✉ {data.email}</span>}
              {data.telefono && <span>📞 {data.telefono}</span>}
              {data.ubicacion && <span>📍 {data.ubicacion}</span>}
              {data.linkedin && <span>🔗 {data.linkedin}</span>}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex" }}>
        {/* Main */}
        <div style={{ flex: 1, padding: "28px 32px" }}>
          {data.resumen && (
            <div style={{ marginBottom: "26px" }}>
              <CreativeTitle>SOBRE MÍ</CreativeTitle>
              <p style={{ margin: 0, fontSize: "13px", lineHeight: "1.7", color: "#cbd5e1" }}>{data.resumen}</p>
            </div>
          )}

          {data.experiencia && data.experiencia.length > 0 && (
            <div style={{ marginBottom: "26px" }}>
              <CreativeTitle>EXPERIENCIA</CreativeTitle>
              {data.experiencia.map((exp, i) => (
                <div key={i} style={{ marginBottom: "18px", paddingLeft: "14px", borderLeft: "2px solid #22c55e" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "14px" }}>{exp.puesto}</div>
                      <div style={{ fontSize: "12px", color: "#22c55e", fontWeight: 600 }}>{exp.empresa}</div>
                    </div>
                    <div style={{ fontSize: "11px", color: "#64748b", background: "#1e293b", padding: "3px 10px", borderRadius: "10px", whiteSpace: "nowrap" }}>{exp.periodo}</div>
                  </div>
                  <ul style={{ margin: "6px 0 0", paddingLeft: "14px" }}>
                    {exp.logros.map((l, j) => (
                      <li key={j} style={{ fontSize: "12px", color: "#cbd5e1", marginBottom: "3px", lineHeight: "1.5" }}>{l}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {data.educacion && data.educacion.length > 0 && (
            <div>
              <CreativeTitle>EDUCACIÓN</CreativeTitle>
              {data.educacion.map((edu, i) => (
                <div key={i} style={{ marginBottom: "10px" }}>
                  <div style={{ fontWeight: 700, fontSize: "13px" }}>{edu.titulo}</div>
                  <div style={{ fontSize: "12px", color: "#64748b" }}>{edu.institucion} · {edu.periodo}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ width: "180px", flexShrink: 0, background: "#1e293b", padding: "28px 18px" }}>
          {data.habilidades?.tecnicas && data.habilidades.tecnicas.length > 0 && (
            <div style={{ marginBottom: "22px" }}>
              <h3 style={{ margin: "0 0 10px", fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px", color: "#22c55e" }}>Stack</h3>
              {data.habilidades.tecnicas.map((s, i) => (
                <div key={i} style={{ fontSize: "11.5px", color: "#cbd5e1", padding: "4px 0", borderBottom: "1px solid #334155" }}>{s}</div>
              ))}
            </div>
          )}
          {data.habilidades?.idiomas && data.habilidades.idiomas.length > 0 && (
            <div style={{ marginBottom: "22px" }}>
              <h3 style={{ margin: "0 0 10px", fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px", color: "#22c55e" }}>Idiomas</h3>
              {data.habilidades.idiomas.map((l, i) => (
                <div key={i} style={{ fontSize: "11.5px", color: "#cbd5e1", padding: "2px 0" }}>{l}</div>
              ))}
            </div>
          )}
          {data.keywords && data.keywords.length > 0 && (
            <div>
              <h3 style={{ margin: "0 0 10px", fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px", color: "#22c55e" }}>Keywords</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                {data.keywords.slice(0, 8).map((k, i) => (
                  <span key={i} style={{ fontSize: "9px", background: "#0f172a", color: "#22c55e", border: "1px solid #22c55e", borderRadius: "3px", padding: "2px 5px" }}>{k}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── helpers ───
function SectionTitle({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
      <h2 style={{ margin: 0, fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color }}>{children}</h2>
      <div style={{ flex: 1, height: "1px", background: color, opacity: 0.3 }} />
    </div>
  );
}

function ClassicTitle({ children }: { children: React.ReactNode }) {
  return <h2 style={{ margin: "0 0 10px", fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #111", paddingBottom: "4px" }}>{children}</h2>;
}

function MinTitle({ children }: { children: React.ReactNode }) {
  return <h2 style={{ margin: "0 0 8px", fontSize: "11px", fontWeight: 700, letterSpacing: "1.5px", color: "#111", borderBottom: "1px solid #ddd", paddingBottom: "4px" }}>{children}</h2>;
}

function CreativeTitle({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
      <span style={{ width: "8px", height: "8px", background: "#22c55e", borderRadius: "50%", flexShrink: 0 }} />
      <h2 style={{ margin: 0, fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", color: "#e2e8f0" }}>{children}</h2>
    </div>
  );
}

export function renderCvTemplate(data: CvData, template: ResumeTemplate) {
  switch (template) {
    case "clasica": return <TemplateClasica data={data} />;
    case "minimalista": return <TemplateMinimalista data={data} />;
    case "creativa": return <TemplateCreativa data={data} />;
    default: return <TemplateModerna data={data} />;
  }
}
