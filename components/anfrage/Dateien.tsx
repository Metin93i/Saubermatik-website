"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { verkleinere } from "@/components/anfrage/fotos";
import { MAX_BYTES, MAX_DATEIEN } from "@/lib/anfrage/felder";

export type Datei = { id: string; file: File; vorschau: string };

const groesse = (bytes: number) => (bytes > 1e6 ? `${(bytes / 1e6).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`);

/** Fotos und PDF anhängen. Fotos werden sofort verkleinert, die Liste zeigt, was mitgeht. */
export function Dateien({ id, dateien, onDateien }: { id: string; dateien: readonly Datei[]; onDateien: (d: Datei[]) => void }) {
  const [laedt, setLaedt] = useState(false);
  const [fehler, setFehler] = useState("");
  const aktuell = useRef(dateien);

  useEffect(() => {
    aktuell.current = dateien;
  }, [dateien]);

  // Vorschaubilder beim Verlassen der Seite wieder freigeben.
  useEffect(() => () => aktuell.current.forEach((d) => d.vorschau && URL.revokeObjectURL(d.vorschau)), []);

  async function waehle(e: ChangeEvent<HTMLInputElement>) {
    const feld = e.currentTarget;
    const neu = [...(feld.files ?? [])];
    feld.value = "";
    if (!neu.length) return;
    setFehler("");
    setLaedt(true);
    const liste = [...dateien];
    let hinweis = "";
    for (const file of neu) {
      if (liste.length >= MAX_DATEIEN) {
        hinweis = `Es sind höchstens ${MAX_DATEIEN} Dateien möglich.`;
        break;
      }
      try {
        const klein = await verkleinere(file);
        if (liste.reduce((summe, d) => summe + d.file.size, klein.size) > MAX_BYTES) {
          hinweis = `„${file.name}“ passt nicht mehr dazu. Zusammen sind 9 MB möglich.`;
          continue;
        }
        liste.push({ id: crypto.randomUUID(), file: klein, vorschau: klein.type === "application/pdf" ? "" : URL.createObjectURL(klein) });
      } catch {
        hinweis = `„${file.name}“ können wir nicht lesen. Bitte wählen Sie ein Foto (JPG, PNG) oder ein PDF.`;
      }
    }
    onDateien(liste);
    setFehler(hinweis);
    setLaedt(false);
  }

  function entferne(weg: Datei) {
    if (weg.vorschau) URL.revokeObjectURL(weg.vorschau);
    setFehler("");
    onDateien(dateien.filter((d) => d.id !== weg.id));
    document.getElementById(id)?.focus();
  }

  return (
    <div className="feld">
      <p className="feld__titel" id={`${id}-titel`}>
        Fotos oder Unterlagen
      </p>
      <p className="feld__hinweis" id={`${id}-hinweis`}>
        Bis zu {MAX_DATEIEN} Dateien. Am besten ein Foto vom ganzen Gebäude und eines aus der Nähe. Sie können Fotos auch später per WhatsApp senden.
      </p>
      {dateien.length ? (
        <ul className="dateien">
          {dateien.map((d) => (
            <li key={d.id}>
              {/* Vorschau aus dem Speicher des Browsers, daher kein next/image. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {d.vorschau ? <img src={d.vorschau} alt="" width={56} height={56} /> : <span className="dateien__pdf">PDF</span>}
              <span className="dateien__name">
                {d.file.name}
                <small>{groesse(d.file.size)}</small>
              </span>
              <button type="button" onClick={() => entferne(d)}>
                Entfernen<span className="sr-only">: {d.file.name}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="dateien__knopf">
        <input
          type="file"
          id={id}
          name="dateien"
          multiple
          accept="image/jpeg,image/png,image/webp,application/pdf"
          onChange={waehle}
          aria-describedby={`${id}-hinweis${fehler ? ` ${id}-fehler` : ""}`}
        />
        <label htmlFor={id} className="btn btn--linie btn--klein">
          {laedt ? "Einen Moment" : dateien.length ? "Weitere hinzufügen" : "Fotos oder PDF hinzufügen"}
        </label>
      </div>
      <div role="status">
        {fehler ? (
          <p id={`${id}-fehler`} className="feld__fehler">
            {fehler}
          </p>
        ) : null}
      </div>
    </div>
  );
}
