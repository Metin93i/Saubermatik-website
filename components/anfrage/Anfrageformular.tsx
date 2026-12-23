"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Dateien, type Datei } from "@/components/anfrage/Dateien";
import { Auswahl, DatenschutzLink, Eingabe, Falle, FormularKontext, Liste, Sendefehler, Textfeld } from "@/components/anfrage/Felder";
import { useFormular } from "@/components/anfrage/useFormular";
import { FLAECHEN, HOEHEN, INTERVALLE, KANAELE, LEISTUNGEN, OBJEKTARTEN, STARTS, ZEITEN, type Kanal } from "@/lib/anfrage/felder";
import { SCHRITT_VON, pruefeAnfrage } from "@/lib/anfrage/pruefen";
import "./formular.css";

type SchrittNr = 1 | 2 | 3;
const SCHRITTE = ["Leistung", "Umfang", "Kontakt"] as const;
const ANKER = "#schritt-";

/** Welche Fragen zu welcher Leistung passen. */
const FUER = {
  flaeche: ["unterhaltsreinigung", "grundreinigung"],
  haus: ["treppenhausreinigung", "hausmeisterservice"],
  anzahl: ["fenster-glasreinigung", "raffstore-lamellenreinigung"],
  hoehe: ["fenster-glasreinigung", "raffstore-lamellenreinigung", "fassadenreinigung"],
};

function hoereAdresse(cb: () => void) {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
}

/** Vorauswahl aus der Adresse, zum Beispiel /kontakt?leistung=winterdienst&objekt=wohnanlage&ort=Balingen */
function useVorwahl(): { leistungen: string[]; objektart: string; ort: string } {
  const query = new URLSearchParams(
    useSyncExternalStore(
      hoereAdresse,
      () => window.location.search,
      () => "",
    ),
  );
  const leistung = query.get("leistung") ?? "";
  const objekt = query.get("objekt") ?? "";
  return {
    leistungen: LEISTUNGEN.some((l) => l.value === leistung) ? [leistung] : [],
    objektart: OBJEKTARTEN.some((o) => o.value === objekt) ? objekt : "",
    ort: (query.get("ort") ?? "").slice(0, 80),
  };
}

function schrittAusAdresse(): SchrittNr {
  const n = window.location.hash.startsWith(ANKER) ? Number(window.location.hash.slice(ANKER.length)) : 1;
  return n === 2 || n === 3 ? n : 1;
}

/**
 * Anfrage in drei kurzen Schritten. Ohne JavaScript stehen alle Schritte untereinander
 * und das Formular geht direkt an den Server.
 */
export function Anfrageformular() {
  const vorwahl = useVorwahl();
  const [schritt, setSchritt] = useState<SchrittNr>(1);
  const [eigene, setEigene] = useState<string[] | null>(null);
  const [eigenesObjekt, setEigenesObjekt] = useState<string | null>(null);
  const [kanal, setKanal] = useState<Kanal>("email");
  const [dateien, setDateien] = useState<Datei[]>([]);
  const titel = useRef<(HTMLHeadingElement | null)[]>([]);
  const gewechselt = useRef(false);

  const { bereit, formRef, fehler, sendet, meldung, sende, zeige, vergiss, setFehler, attribute } = useFormular(pruefeAnfrage, (fd) => {
    fd.delete("dateien");
    dateien.forEach((d) => fd.append("dateien", d.file));
  });

  const leistungen = eigene ?? vorwahl.leistungen;
  const objektart = eigenesObjekt ?? vorwahl.objektart;
  /** Ohne JavaScript und ohne passende Auswahl sind alle Fragen sichtbar. */
  const passt = (welche: readonly string[]) => !bereit || leistungen.some((l) => welche.includes(l));

  // Wer schon etwas ausgewählt hat, bevor das Skript geladen war, behält seine Auswahl. Ebenso nach dem Neuladen.
  useLayoutEffect(() => {
    if (!formRef.current) return;
    const da = new FormData(formRef.current);
    if (da.has("leistungen")) setEigene(da.getAll("leistungen").map(String));
    if (da.has("objektart")) setEigenesObjekt(String(da.get("objektart")));
    setKanal(da.get("kanal") as Kanal);
  }, [formRef]);

  // Der Ort aus der Adresse kommt nur in ein leeres Feld.
  useEffect(() => {
    const feld = formRef.current?.elements.namedItem("ort");
    if (feld instanceof HTMLInputElement && !feld.value) feld.value = vorwahl.ort;
  }, [formRef, vorwahl.ort]);

  // Die Zurück-Taste des Browsers geht einen Schritt zurück, statt das Formular zu verlassen.
  useEffect(() => {
    const zurueck = () => {
      gewechselt.current = true;
      setSchritt(schrittAusAdresse());
    };
    window.addEventListener("popstate", zurueck);
    return () => window.removeEventListener("popstate", zurueck);
  }, []);

  useEffect(() => {
    if (!gewechselt.current) return;
    gewechselt.current = false;
    const h = titel.current[schritt - 1];
    h?.focus({ preventScroll: true });
    h?.closest("form")?.scrollIntoView({ block: "start" });
  }, [schritt]);

  function geheZu(n: SchrittNr) {
    gewechselt.current = true;
    window.history.pushState(null, "", `${ANKER}${n}`);
    setSchritt(n);
  }

  function weiter() {
    if (!formRef.current) return;
    const alle = pruefeAnfrage(new FormData(formRef.current)).fehler;
    const hier = Object.fromEntries(Object.entries(alle).filter(([feld]) => SCHRITT_VON[feld] === schritt));
    if (Object.keys(hier).length) return zeige(hier);
    setFehler({});
    if (schritt < 3) geheZu((schritt + 1) as SchrittNr);
  }

  async function absenden(e: FormEvent) {
    e.preventDefault();
    if (schritt < 3) return weiter();
    const falsch = await sende();
    const erstes = Math.min(...Object.keys(falsch ?? {}).map((feld) => SCHRITT_VON[feld] ?? 3), 3) as SchrittNr;
    if (falsch && erstes < schritt) {
      gewechselt.current = true;
      setSchritt(erstes);
    }
  }

  function kopf(n: SchrittNr, text: string) {
    return (
      <h2
        ref={(el) => {
          titel.current[n - 1] = el;
        }}
        tabIndex={-1}
        className="formular__titel"
      >
        <span className="sr-only">Schritt {n} von 3: </span>
        {text}
      </h2>
    );
  }

  return (
    <FormularKontext value={{ id: "anfrage", fehler }}>
      <form ref={formRef} id="kontakt-anfrage" className="formular" data-bereit={bereit || undefined} aria-label="Angebot anfragen" {...attribute} onSubmit={absenden}>
        <input type="hidden" name="art" value="anfrage" />
        <ol className="fortschritt">
          {SCHRITTE.map((name, i) => (
            <li key={name} data-fertig={i + 1 <= schritt || undefined} aria-current={i + 1 === schritt ? "step" : undefined}>
              {name}
            </li>
          ))}
        </ol>

        <div className="schritt" data-aktiv={schritt === 1 || undefined}>
          {kopf(1, "Worum geht es?")}
          <Auswahl
            name="leistungen"
            typ="checkbox"
            label="Welche Leistung brauchen Sie?"
            hinweis="Mehrere sind möglich."
            wahl={LEISTUNGEN}
            spalten={3}
            gewaehlt={leistungen}
            onWahl={(v, an) => setEigene(an ? [...leistungen, v] : leistungen.filter((l) => l !== v))}
          />
          <Auswahl name="objektart" typ="radio" label="Um was für ein Gebäude geht es?" wahl={OBJEKTARTEN} spalten={3} gewaehlt={[objektart]} onWahl={setEigenesObjekt} />
          <Eingabe
            name="ort"
            label="Ort oder Postleitzahl des Gebäudes"
            autoComplete="address-level2"
            enterKeyHint="next"
            maxLength={80}
            required
            className="feld--schmal"
          />
          <div className="formular__knoepfe nur-js">
            <button type="button" className="btn btn--orange" onClick={weiter}>
              Weiter
            </button>
          </div>
        </div>

        <div className="schritt" data-aktiv={schritt === 2 || undefined}>
          {kopf(2, "Erzählen Sie uns etwas mehr")}
          <p className="formular__text">Alles in diesem Schritt ist freiwillig. Was Sie nicht wissen, klären wir bei der Besichtigung.</p>
          {passt(FUER.flaeche) ? <Auswahl name="flaeche" typ="radio" label="Wie groß ist die Fläche ungefähr?" wahl={FLAECHEN} spalten={3} /> : null}
          {passt(FUER.haus) ? (
            <div className="formular__paar formular__paar--kurz">
              <Eingabe name="etagen" label="Etagen" inputMode="numeric" maxLength={20} />
              <Eingabe name="wohnungen" label="Wohnungen" inputMode="numeric" maxLength={20} />
            </div>
          ) : null}
          {passt(FUER.anzahl) ? <Eingabe name="anzahl" label="Wie viele Fenster oder Raffstores ungefähr?" maxLength={80} className="feld--schmal" /> : null}
          {passt(FUER.hoehe) ? <Auswahl name="hoehe" typ="radio" label="Wie hoch liegen die Flächen?" wahl={HOEHEN} spalten={2} /> : null}
          <div className="formular__paar">
            <Liste name="intervall" label="Wie oft?" wahl={INTERVALLE} />
            <Liste name="start" label="Ab wann?" wahl={STARTS} />
          </div>
          <Dateien id="anfrage-dateien" dateien={dateien} onDateien={setDateien} />
          <Textfeld name="nachricht" label="Was sollten wir noch wissen?" hinweis="Zum Beispiel Zugang, gewünschte Zeiten oder Besonderheiten." rows={4} maxLength={2000} />
          <div className="formular__knoepfe nur-js">
            <button type="button" className="btn btn--orange" onClick={weiter}>
              Weiter
            </button>
            <button type="button" className="btn btn--linie" onClick={() => window.history.back()}>
              Zurück
            </button>
          </div>
        </div>

        <div className="schritt" data-aktiv={schritt === 3 || undefined}>
          {kopf(3, "Wie erreichen wir Sie?")}
          <div className={objektart === "privat" ? "" : "formular__paar"}>
            <Eingabe name="name" label="Ihr Name" autoComplete="name" autoCapitalize="words" enterKeyHint="next" maxLength={120} required />
            {objektart === "privat" ? null : <Eingabe name="firma" label="Firma oder Verwaltung" freiwillig autoComplete="organization" enterKeyHint="next" maxLength={160} />}
          </div>
          <Auswahl
            name="kanal"
            typ="radio"
            label="Wie sollen wir antworten?"
            wahl={KANAELE}
            spalten={3}
            gewaehlt={[kanal]}
            onWahl={(v) => {
              setKanal(v as Kanal);
              vergiss("email", "telefon");
            }}
          />
          <div className="formular__paar">
            <Eingabe
              name="email"
              label="E-Mail-Adresse"
              type="email"
              autoComplete="email"
              enterKeyHint="next"
              maxLength={254}
              freiwillig={kanal !== "email"}
              required={bereit && kanal === "email"}
            />
            <Eingabe
              name="telefon"
              label="Telefonnummer"
              type="tel"
              autoComplete="tel"
              enterKeyHint="send"
              maxLength={40}
              freiwillig={kanal === "email"}
              required={bereit && kanal !== "email"}
            />
          </div>
          {kanal === "telefon" || !bereit ? <Auswahl name="zeit" typ="radio" label="Wann erreichen wir Sie am besten?" freiwillig wahl={ZEITEN} spalten={3} /> : null}
          <Falle />
          <p className="formular__text">
            Wir verwenden Ihre Angaben, um Ihre Anfrage zu bearbeiten und ein Angebot zu erstellen. Mehr dazu in der{" "}
            <DatenschutzLink />.
          </p>
          <div>
            <Sendefehler text={meldung} />
            <div className="formular__knoepfe">
              <button type="submit" className="btn btn--orange" aria-disabled={sendet || undefined}>
                {sendet ? "Wird gesendet" : "Anfrage senden"}
              </button>
              <button type="button" className="btn btn--linie nur-js" onClick={() => window.history.back()}>
                Zurück
              </button>
            </div>
            <p className="formular__klein">Kostenlos und unverbindlich.</p>
          </div>
        </div>
      </form>
    </FormularKontext>
  );
}
