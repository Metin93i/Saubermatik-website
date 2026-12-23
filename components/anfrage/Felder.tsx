"use client";

import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import type { Wahl } from "@/lib/anfrage/felder";
import type { Fehler } from "@/lib/anfrage/pruefen";
import { getBusinessPhone } from "@/lib/phone";

/** Name des Formulars (für eindeutige IDs) und aktuelle Fehler. */
const Kontext = createContext<{ id: string; fehler: Fehler }>({ id: "formular", fehler: {} });
export const FormularKontext = Kontext.Provider;

function useFeld(name: string, hinweis?: ReactNode) {
  const { id, fehler } = useContext(Kontext);
  const feldId = `${id}-${name}`;
  const text = fehler[name];
  return {
    feldId,
    text,
    beschrieben: [hinweis ? `${feldId}-hinweis` : "", text ? `${feldId}-fehler` : ""].filter(Boolean).join(" ") || undefined,
  };
}

function Hinweis({ id, children }: { id: string; children?: ReactNode }) {
  return children ? (
    <p id={`${id}-hinweis`} className="feld__hinweis">
      {children}
    </p>
  ) : null;
}

function FehlerText({ id, text }: { id: string; text?: string }) {
  return text ? (
    <p id={`${id}-fehler`} className="feld__fehler">
      {text}
    </p>
  ) : null;
}

const Freiwillig = () => <span className="feld__freiwillig"> (freiwillig)</span>;

type Basis = { name: string; label: string; hinweis?: ReactNode; freiwillig?: boolean; className?: string };

export function Eingabe({ name, label, hinweis, freiwillig, className = "", ...rest }: Basis & Omit<ComponentProps<"input">, "name" | "id">) {
  const { feldId, text, beschrieben } = useFeld(name, hinweis);
  return (
    <div className={`feld ${className}`}>
      <label htmlFor={feldId}>
        {label}
        {freiwillig ? <Freiwillig /> : null}
      </label>
      <Hinweis id={feldId}>{hinweis}</Hinweis>
      <input id={feldId} name={name} className="feld__eingabe" aria-invalid={text ? true : undefined} aria-describedby={beschrieben} {...rest} />
      <FehlerText id={feldId} text={text} />
    </div>
  );
}

export function Textfeld({ name, label, hinweis, freiwillig, className = "", ...rest }: Basis & Omit<ComponentProps<"textarea">, "name" | "id">) {
  const { feldId, text, beschrieben } = useFeld(name, hinweis);
  return (
    <div className={`feld ${className}`}>
      <label htmlFor={feldId}>
        {label}
        {freiwillig ? <Freiwillig /> : null}
      </label>
      <Hinweis id={feldId}>{hinweis}</Hinweis>
      <textarea id={feldId} name={name} className="feld__eingabe" aria-invalid={text ? true : undefined} aria-describedby={beschrieben} {...rest} />
      <FehlerText id={feldId} text={text} />
    </div>
  );
}

export function Liste({ name, label, hinweis, className = "", wahl }: Basis & { wahl: readonly Wahl[] }) {
  const { feldId, beschrieben } = useFeld(name, hinweis);
  return (
    <div className={`feld ${className}`}>
      <label htmlFor={feldId}>{label}</label>
      <Hinweis id={feldId}>{hinweis}</Hinweis>
      <select id={feldId} name={name} className="feld__eingabe" defaultValue="" aria-describedby={beschrieben}>
        <option value="">Bitte wählen</option>
        {wahl.map((w) => (
          <option key={w.value} value={w.value}>
            {w.label}
          </option>
        ))}
      </select>
    </div>
  );
}

type AuswahlProps = Basis & {
  wahl: readonly Wahl[];
  /** „radio“: eine Antwort. „checkbox“: mehrere. */
  typ: "radio" | "checkbox";
  /** Gewählte Werte. Fehlt die Angabe, merkt sich der Browser die Auswahl selbst. */
  gewaehlt?: readonly string[];
  onWahl?: (value: string, an: boolean) => void;
  vorgabe?: string;
  spalten?: 2 | 3;
};

/** Antworten als große Tasten. Dahinter stehen normale Auswahlfelder. */
export function Auswahl({ name, label, hinweis, freiwillig, className = "", wahl, typ, gewaehlt, onWahl, vorgabe, spalten }: AuswahlProps) {
  const { feldId, text, beschrieben } = useFeld(name, hinweis);
  return (
    <fieldset className={`feld ${className}`} aria-describedby={beschrieben}>
      <legend>
        {label}
        {freiwillig ? <Freiwillig /> : null}
      </legend>
      <Hinweis id={feldId}>{hinweis}</Hinweis>
      <div className="tasten" data-spalten={spalten}>
        {wahl.map((w) => (
          <label key={w.value} className="taste">
            <input
              type={typ}
              name={name}
              value={w.value}
              {...(gewaehlt
                ? { checked: gewaehlt.includes(w.value), onChange: (e) => onWahl?.(w.value, e.currentTarget.checked) }
                : { defaultChecked: vorgabe === w.value, onChange: onWahl && ((e) => onWahl(w.value, e.currentTarget.checked)) })}
            />
            <span>{w.label}</span>
          </label>
        ))}
      </div>
      <FehlerText id={feldId} text={text} />
    </fieldset>
  );
}

/** Öffnet einen neuen Tab. Sonst wären alle Eingaben weg, wenn jemand mitten im Formular nachliest. */
export function DatenschutzLink() {
  return (
    <a href="/datenschutz" target="_blank" className="link">
      Datenschutzerklärung<span className="sr-only"> (öffnet einen neuen Tab)</span>
    </a>
  );
}

/** Falle für Bots. Menschen sehen das Feld nicht, Vorlesehilfen überspringen es. */
export function Falle() {
  return (
    <div className="falle" aria-hidden="true">
      <label>
        Bitte leer lassen
        <input name="zusatz" type="text" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

/** Meldung, wenn das Senden scheitert. Steht direkt beim Knopf. */
export function Sendefehler({ text }: { text: string }) {
  const phone = getBusinessPhone();
  return (
    <div role="alert">
      {text ? (
        <p className="formular__meldung">
          {text}{" "}
          <a href={phone.telHref} className="link whitespace-nowrap font-semibold">
            {phone.display}
          </a>
        </p>
      ) : null}
    </div>
  );
}
