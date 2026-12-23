"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { LEERE_ABLAGE, beobachteAblage, entferne, fuegeHinzu, liesAblage } from "@/components/anfrage/ablage";
import { useFormularKontext } from "@/components/anfrage/Felder";
import { MAX_DATEIEN } from "@/lib/anfrage/felder";

const groesse = (bytes: number) => (bytes > 1e6 ? `${(bytes / 1e6).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`);

const useAblage = () => useSyncExternalStore(beobachteAblage, liesAblage, () => LEERE_ABLAGE);

/** Eine Zeile vor dem Absenden: Was geht mit, und hat etwas nicht geklappt? */
export function DateienStand() {
  const { dateien, offen, hinweis } = useAblage();
  const stand = offen ? "Ihre Fotos werden noch vorbereitet." : dateien.length ? `Angehängt: ${dateien.length === 1 ? "1 Datei" : `${dateien.length} Dateien`}` : "";
  return (
    <div role="status" className="dateien__stand">
      {stand ? <p>{stand}</p> : null}
      {hinweis ? <p className="feld__fehler">{hinweis}</p> : null}
    </div>
  );
}

/** Fotos und PDF anhängen. Fotos werden sofort verkleinert, die Liste zeigt, was mitgeht. */
export function Dateien({ id }: { id: string }) {
  const { dateien, offen, hinweis } = useAblage();
  const { fehler, vergiss } = useFormularKontext();
  const feld = useRef<HTMLInputElement>(null);
  const meldung = hinweis || fehler.dateien;

  // Im langsamen Netz kann jemand Fotos wählen, bevor das Skript da ist. Diese Dateien übernehmen.
  useEffect(() => {
    if (!feld.current?.files?.length) return;
    fuegeHinzu([...feld.current.files]);
    feld.current.value = "";
  }, []);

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
              <button
                type="button"
                onClick={() => {
                  entferne(d.id);
                  vergiss("dateien");
                  document.getElementById(id)?.focus();
                }}
              >
                Entfernen<span className="sr-only">: {d.file.name}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="dateien__knopf">
        <input
          ref={feld}
          type="file"
          id={id}
          name="dateien"
          multiple
          accept="image/jpeg,image/png,image/webp,application/pdf"
          onChange={(e) => {
            fuegeHinzu([...(e.currentTarget.files ?? [])]);
            e.currentTarget.value = "";
            vergiss("dateien");
          }}
          aria-describedby={`${id}-hinweis${meldung ? ` ${id}-fehler` : ""}`}
        />
        <label htmlFor={id} className="btn btn--linie btn--klein">
          {offen ? "Wird vorbereitet" : dateien.length ? "Weitere hinzufügen" : "Fotos oder PDF hinzufügen"}
        </label>
      </div>
      <div role="status">
        {meldung ? (
          <p id={`${id}-fehler`} className="feld__fehler">
            {meldung}
          </p>
        ) : null}
      </div>
    </div>
  );
}
