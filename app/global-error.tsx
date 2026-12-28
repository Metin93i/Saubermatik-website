"use client";

import type { CSSProperties } from "react";
import { getBusinessPhone } from "@/lib/phone";

const knopf: CSSProperties = {
  display: "inline-block",
  margin: "0 12px 12px 0",
  padding: "14px 22px",
  border: "1.5px solid #0e0f10",
  borderRadius: 7,
  background: "transparent",
  color: "#0e0f10",
  font: "inherit",
  fontWeight: 700,
  textDecoration: "none",
  cursor: "pointer",
};

/**
 * Letzte Rückfallseite: Der Server meldet einen Fehler oder der Rahmen der Seite lädt nicht.
 * Sie steht ganz für sich und bringt ihre Gestaltung selbst mit. Die Stildatei der Website ist hier nicht da.
 */
export default function LetzteFehlerseite() {
  const phone = getBusinessPhone();
  return (
    <html lang="de">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex" />
        <title>Die Seite hat nicht richtig geladen | Saubermatik</title>
      </head>
      <body style={{ margin: 0, padding: "48px 20px", background: "#f3f5f4", color: "#0e0f10", font: "18px/1.5 Archivo, Arial, Helvetica, sans-serif" }}>
        <main style={{ maxWidth: 640, margin: "0 auto" }}>
          <p style={{ margin: 0, fontWeight: 700 }}>Saubermatik Reinigungsservice</p>
          <h1 style={{ margin: "24px 0 16px", fontSize: 34, lineHeight: 1.15 }}>Diese Seite hat nicht richtig geladen</h1>
          <p style={{ margin: "0 0 28px" }}>Bitte laden Sie die Seite neu. Hilft das nicht, rufen Sie uns bitte an.</p>
          <button type="button" style={{ ...knopf, background: "#0e0f10", color: "#ffffff" }} onClick={() => window.location.reload()}>
            Seite neu laden
          </button>
          <a href={phone.telHref} style={knopf}>
            Anrufen: {phone.display}
          </a>
        </main>
      </body>
    </html>
  );
}
