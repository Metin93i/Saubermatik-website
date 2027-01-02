"use client";

import { createContext, useContext, type ComponentProps, type ReactNode, type KeyboardEvent } from "react";
import type { Werte } from "@/components/anfrage/useFormular";
import type { Wahl } from "@/lib/anfrage/felder";
import type { Fehler } from "@/lib/anfrage/pruefen";
import { getBusinessPhone } from "@/lib/phone";

type FormularStand = {
  /** Name des Formulars, für eindeutige IDs. */
  id: string;
  fehler: Fehler;
  /** Eingaben von vorhin, wenn jemand auf die Seite zurückkommt. */
  werte: Werte;
  /** Nimmt den Fehler eines Feldes zurück. */
  vergiss: (...namen: string[]) => void;
};
const Kontext = createContext<FormularStand>({ id: "formular", fehler: {}, werte: {}, vergiss: () => {} });
export const FormularKontext = Kontext.Provider;
export const useFormularKontext = () => useContext(Kontext);

function useFeld(name: string, hinweis?: ReactNode) {
  const { id, fehler, werte } = useContext(Kontext);
  const feldId = `${id}-${name}`;
  const text = fehler[name];
  return {
    feldId,
    text,
    vorher: werte[name],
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

/** Die Taste „Weiter“ der Handytastatur springt ins nächste Feld, statt das Formular zu senden. */
function zumNaechstenFeld(e: KeyboardEvent<HTMLInputElement>) {
  if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
  const felder = Array.from(e.currentTarget.form?.querySelectorAll<HTMLElement>("input:not([type=hidden], [type=radio], [type=checkbox], [type=file], [tabindex='-1']), textarea, select") ?? []);
  const naechstes = felder.slice(felder.indexOf(e.currentTarget) + 1).find((f) => f.offsetParent !== null);
  if (!naechstes) return;
  e.preventDefault();
  naechstes.focus();
}

export function Eingabe({ name, label, hinweis, freiwillig, className = "", ...rest }: Basis & Omit<ComponentProps<"input">, "name" | "id">) {
  const { feldId, text, vorher, beschrieben } = useFeld(name, hinweis);
  return (
    <div className={`feld ${className}`}>
      <label htmlFor={feldId}>
        {label}
        {freiwillig ? <Freiwillig /> : null}
      </label>
      <Hinweis id={feldId}>{hinweis}</Hinweis>
      <input id={feldId} name={name} defaultValue={vorher?.[0]} className="feld__eingabe" aria-invalid={text ? true : undefined} aria-describedby={beschrieben} {...rest} onKeyDown={rest.enterKeyHint === "next" ? zumNaechstenFeld : undefined} />
      <FehlerText id={feldId} text={text} />
    </div>
  );
}

export function Textfeld({ name, label, hinweis, freiwillig, className = "", ...rest }: Basis & Omit<ComponentProps<"textarea">, "name" | "id">) {
  const { feldId, text, vorher, beschrieben } = useFeld(name, hinweis);
  return (
    <div className={`feld ${className}`}>
      <label htmlFor={feldId}>
        {label}
        {freiwillig ? <Freiwillig /> : null}
      </label>
      <Hinweis id={feldId}>{hinweis}</Hinweis>
      <textarea id={feldId} name={name} defaultValue={vorher?.[0]} className="feld__eingabe" aria-invalid={text ? true : undefined} aria-describedby={beschrieben} {...rest} />
      <FehlerText id={feldId} text={text} />
    </div>
  );
}

export function Liste({ name, label, hinweis, className = "", wahl, onWahl }: Basis & { wahl: readonly Wahl[]; onWahl?: (value: string) => void }) {
  const { feldId, vorher, beschrieben } = useFeld(name, hinweis);
  return (
    <div className={`feld ${className}`}>
      <label htmlFor={feldId}>{label}</label>
      <Hinweis id={feldId}>{hinweis}</Hinweis>
      <select
        id={feldId}
        name={name}
        className="feld__eingabe"
        defaultValue={vorher?.[0] ?? ""}
        aria-describedby={beschrieben}
        onChange={onWahl && ((e) => onWahl(e.currentTarget.value))}
      >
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
  spalten?: 2 | 3;
};

/** Antworten als große Tasten. Dahinter stehen normale Auswahlfelder. Ein Fehler steht über den Tasten, sonst liegt er auf dem Handy außerhalb des Bildes. */
export function Auswahl({ name, label, hinweis, freiwillig, className = "", wahl, typ, gewaehlt, onWahl, spalten }: AuswahlProps) {
  const { feldId, text, vorher, beschrieben } = useFeld(name, hinweis);
  return (
    <fieldset className={`feld ${className}`} aria-describedby={beschrieben}>
      <legend>
        {label}
        {freiwillig ? <Freiwillig /> : null}
      </legend>
      <Hinweis id={feldId}>{hinweis}</Hinweis>
      <FehlerText id={feldId} text={text} />
      <div className="tasten" data-spalten={spalten}>
        {wahl.map((w) => (
          <label key={w.value} className="taste" data-breit={w.breit}>
            <input
              type={typ}
              name={name}
              value={w.value}
              {...(gewaehlt
                ? { checked: gewaehlt.includes(w.value), onChange: (e) => onWahl?.(w.value, e.currentTarget.checked) }
                : { defaultChecked: vorher?.includes(w.value), onChange: onWahl && ((e) => onWahl(w.value, e.currentTarget.checked)) })}
            />
            <span>{w.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Öffnet einen neuen Tab. So bleibt das Formular offen, wenn jemand mitten im Ausfüllen nachliest. */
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
          {text} Oder rufen Sie uns an:{" "}
          <a href={phone.telHref} className="link whitespace-nowrap font-semibold">
            {phone.display}
          </a>
        </p>
      ) : null}
    </div>
  );
}
