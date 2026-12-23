"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { useBereit } from "@/components/anfrage/useFormular";
import { SecureOpsZeichen } from "./Zeichen";
import "./melde-probe.css";

const MELDUNGEN = [
  { id: "container", text: "Der Container ist voll", ort: "Müllraum" },
  { id: "bereich", text: "Ein Bereich wurde übersehen", ort: "Treppenhaus, 2. Stock" },
  { id: "schaden", text: "Etwas ist beschädigt", ort: "Eingang" },
] as const;

const STUFEN = ["Eingegangen", "In Arbeit", "Erledigt"] as const;
/** Abstand zwischen den Stufen im Beispiel (Millisekunden). */
const TAKT = 1500;

function Anfrage({ text, ort, stufe, neu = false }: { text: string; ort: string; stufe: number; neu?: boolean }) {
  return (
    <li className="anfragen__zeile" data-neu={neu || undefined}>
      <div>
        <div className="anfragen__inhalt">
          <p>
            <b>{text}</b>
            <span>{ort}</span>
          </p>
          <p className="anfragen__status">
            <span aria-hidden className="stufen" style={{ "--stufe": stufe + 1 } as CSSProperties}>
              {STUFEN.map((s) => (
                <i key={s} />
              ))}
            </span>
            {STUFEN[stufe]}
          </p>
        </div>
      </div>
    </li>
  );
}

/**
 * Beispiel zum Ausprobieren: Meldung absenden und zusehen, wie sie im Portal ankommt.
 * Vereinfachte Darstellung mit erfundenen Angaben. Es wird nichts verschickt.
 */
export function MeldeProbe() {
  const bereit = useBereit();
  const [wahl, setWahl] = useState<string>(MELDUNGEN[0].id);
  /** null: noch nicht gesendet. Danach Stufe 0 bis 2. */
  const [stufe, setStufe] = useState<number | null>(null);
  const danke = useRef<HTMLParagraphElement>(null);
  const meldung = MELDUNGEN.find((m) => m.id === wahl) ?? MELDUNGEN[0];
  const gesendet = stufe !== null;

  useEffect(() => {
    if (gesendet) danke.current?.focus({ preventScroll: true });
  }, [gesendet]);

  useEffect(() => {
    if (stufe === null || stufe >= STUFEN.length - 1) return;
    const t = window.setTimeout(() => setStufe(stufe + 1), TAKT);
    return () => window.clearTimeout(t);
  }, [stufe]);

  function absenden(e: FormEvent) {
    e.preventDefault();
    setStufe(0);
  }

  return (
    <div className="probe">
      <div className="probe__teile">
        <div className="probe__handy">
          <h2 className="probe__titel">Nach dem Scannen</h2>
          <div className="handy">
            <div className="handy__kopf">
              Meldung an Saubermatik
              <span>Musterhaus, Eingang</span>
            </div>
            {gesendet ? (
              <div className="handy__inhalt">
                <p ref={danke} tabIndex={-1} className="handy__danke">
                  Danke, die Meldung ist angekommen.
                </p>
                <p className="handy__klein">So sieht es jetzt im Portal aus.</p>
                <button type="button" className="handy__knopf handy__knopf--linie" onClick={() => setStufe(null)}>
                  Andere Meldung
                </button>
              </div>
            ) : (
              <form className="handy__inhalt" onSubmit={absenden}>
                <fieldset>
                  <legend>Was ist Ihnen aufgefallen?</legend>
                  {MELDUNGEN.map((m) => (
                    <label key={m.id} className="handy__wahl">
                      <input type="radio" name="probe-meldung" value={m.id} checked={wahl === m.id} onChange={() => setWahl(m.id)} />
                      {m.text}
                    </label>
                  ))}
                </fieldset>
                {/* Bis das Skript läuft, tut der Knopf nichts. Sonst würde ein früher Druck die Seite neu laden. */}
                <button type={bereit ? "submit" : "button"} className="handy__knopf">
                  Meldung absenden
                </button>
              </form>
            )}
          </div>
        </div>
        <div className="probe__portal">
          <h2 className="probe__titel">Im Kundenportal</h2>
          <div className="portal">
            <div className="portal__kopf">
              <b>
                <SecureOpsZeichen />
                SecureOps
              </b>
              <span>Musterhaus</span>
            </div>
            <div className="portal__inhalt">
              <h3>Anfragen</h3>
              <ul className="anfragen">
                {stufe !== null ? <Anfrage key="neu" text={meldung.text} ort={meldung.ort} stufe={stufe} neu /> : null}
                <Anfrage text="Fenster im Treppenhaus reinigen" ort="Alle Stockwerke" stufe={1} />
                <Anfrage text="Fahrradraum fegen" ort="Untergeschoss" stufe={2} />
              </ul>
              <h3>Dokumente</h3>
              <ul className="dokumente">
                <li>
                  Protokoll November <span>PDF</span>
                </li>
                <li>
                  Protokoll Oktober <span>PDF</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <p className="probe__hinweis">Vereinfachtes Beispiel zum Ausprobieren. Es wird nichts verschickt.</p>
      <p role="status" className="sr-only">
        {stufe === null ? "" : `${meldung.text}: ${STUFEN[stufe]}`}
      </p>
    </div>
  );
}
