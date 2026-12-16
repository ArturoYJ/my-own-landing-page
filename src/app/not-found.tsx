import Link from "next/link";
import Nav from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <div className="dot-grid" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />
      <Nav />
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "6rem var(--section-padding-horizontal) 4rem",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            maxWidth: "560px",
            width: "100%",
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-card)",
            padding: "2.5rem",
          }}
        >
          <div className="section-label" style={{ marginBottom: "1rem" }}>
            <span className="accent-line" aria-hidden="true" />
            404 // Ruta no encontrada
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              marginBottom: "0.75rem",
              color: "var(--text-primary)",
            }}
          >
            Recurso fuera de índice
          </h1>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              marginBottom: "2rem",
            }}
          >
            La ruta solicitada no existe o fue movida dentro de la arquitectura
            del portafolio.
          </p>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "0.85rem 1.75rem",
              background: "var(--accent-primary)",
              color: "#08080a",
              borderRadius: "var(--radius-card)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              fontWeight: 600,
              textDecoration: "none",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            ← Volver al inicio
          </Link>
        </div>
      </main>
    </>
  );
}
