"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { fertigeDateien, leereAblage } from "@/components/anfrage/ablage";
import { Dateien, DateienStand } from "@/components/anfrage/Dateien";
import { Auswahl, DatenschutzLink, Eingabe, Falle, FormularKontext, Liste, Sendefehler, Textfeld } from "@/components/anfrage/Felder";
import { springeZumFehler, useFormular } from "@/components/anfrage/useFormular";
import { FLAECHEN, HOEHEN, INTERVALLE, KANAELE, LEISTUNGEN, OBJEKTARTEN, STARTS, ZEITEN, type Kanal } from "@/lib/anfrage/felder";
import { SCHRITT_VON, pruefeAnfrage } from "@/lib/anfrage/pruefen";

type SchrittNr = 1 | 2 | 3;
const SCHRITTE = ["Leistung", "Umfang", "Kontakt"] as const;
const ANKER = "#schritt-";
/** Merkt im Verlauf des Browsers, dass ein Schritt über „Weiter“ kam. */
const VON_SCHRITT = "vonSchritt";
/** Merkt im Verlauf, dass die Vorauswahl dieser Adresse schon im Formular steht. */
const EINGETRAGEN = "vorwahlEingetragen";
const FORM_ID = "kontakt-anfrage";

/** Kommt das Skript der Seite nicht an, stehen nach sechs Sekunden alle Fragen untereinander. Dann lässt sich das Formular auch so absenden. */
const NOTFALL = `setTimeout(function(){var f=document.getElementById("${FORM_ID}");if(f&&!f.dataset.bereit)f.dataset.alles="ja"},6000)`;

type Leistung = (typeof LEISTUNGEN)[number]["value"];

/** Welche Fragen zu welcher Leistung passen. */
const FUER: Record<string, readonly Leistung[]> = {
  wunsch: ["sonstiges"],
  flaeche: ["unterhaltsreinigung", "grundreinigung"],
  haus: ["treppenhausreinigung", "hausmeisterservice"],
  anzahl: ["fenster-glasreinigung", "raffstore-lamellenreinigung"],
  hoehe: ["fenster-glasreinigung", "raffstore-lamellenreinigung", "fassadenreinigung"],
  aussen: ["gruenanlagenpflege", "winterdienst"],
  raeumen: ["entruempelung"],
};
/** Hier ist „Wie oft?“ keine sinnvolle Frage: Der Winterdienst richtet sich nach dem Wetter, geräumt wird einmal. */
const OHNE_TURNUS: readonly string[] = ["winterdienst", "entruempelung"] satisfies readonly Leistung[];

/** Vorauswahl aus der Adresse, zum Beispiel /kontakt?leistung=winterdienst&objekt=wohnanlage&ort=Balingen */
function vorwahlAus(adresse: string): { leistungen: string[]; objektart: string; ort: string } {
  const query = new URLSearchParams(adresse);
  const leistung = query.get("leistung") ?? "";
  const objekt = query.get("objekt") ?? "";
  return {
    leistungen: LEISTUNGEN.some((l) => l.value === leistung) ? [leistung] : [],
    objektart: OBJEKTARTEN.some((o) => o.value === objekt) ? objekt : "",
    ort: (query.get("ort") ?? "").slice(0, 80),
  };
}

/**
 * Was die Adresse zuletzt ins Formular eingetragen hat. Wer mit einer neuen Vorauswahl zurückkommt, bekommt die neue Leistung dazu.
 * Gebäude und Ort gibt es nur einmal: Die neue Vorauswahl ersetzt die alte. Was der Besucher selbst eingetragen hat, bleibt.
 */
let vorgabe = { adresse: "", objektart: "", ort: "" };

/** Der Schritt aus der Adresse. Fehlt in Schritt 1 noch etwas, geht es dort weiter. */
function schrittAusAdresse(form: HTMLFormElement | null): SchrittNr {
  const n = window.location.hash.startsWith(ANKER) ? Number(window.location.hash.slice(ANKER.length)) : 1;
  if (!form || (n !== 2 && n !== 3)) return 1;
  return Object.keys(pruefeAnfrage(new FormData(form)).fehler).some((feld) => SCHRITT_VON[feld] === 1) ? 1 : n;
}

/**
 * Anfrage in drei kurzen Schritten. Ohne JavaScript stehen alle Schritte untereinander
 * und das Formular geht direkt an den Server.
 */
export function Anfrageformular() {
  const { bereit, formRef, werte, sendet, meldung, sende, zeige, vergiss, setFehler, kontext, attribute } = useFormular({
    id: "anfrage",
    pruefe: pruefeAnfrage,
    ergaenze: async (fd) => {
      const { dateien, hinweis } = await fertigeDateien();
      fd.delete("dateien");
      dateien.forEach((d) => fd.append("dateien", d));
      return hinweis;
    },
    onGesendet: leereAblage,
  });
  const [vorher] = useState(() => vorgabe);
  const [eingetragen] = useState(() => typeof window !== "undefined" && Boolean(window.history.state?.[EINGETRAGEN]));
  /** Die Anfrage ist schon abgeschickt oder dabei gescheitert, während eine andere Seite offen war. Dann geht es beim Absenden weiter. */
  const [unterwegs] = useState(() => sendet || Boolean(meldung));
  const [schritt, setSchritt] = useState<SchrittNr>(1);
  const [alles, setAlles] = useState(false);
  const [leistungen, setLeistungen] = useState<readonly string[]>(werte.leistungen ?? []);
  const [objektart, setObjektart] = useState(werte.objektart?.[0] ?? "");
  const [kanal, setKanal] = useState<Kanal>((werte.kanal?.[0] as Kanal | undefined) ?? "email");
  const [start, setStart] = useState(werte.start?.[0] ?? "");
  const titel = useRef<(HTMLHeadingElement | null)[]>([]);
  const gewechselt = useRef<"" | "vor" | "zurueck">("");

  /** Stehen alle Schritte untereinander, sind auch alle Fragen sichtbar. */
  const alleFragen = !bereit || alles;
  const passt = (welche: readonly string[]) => alleFragen || leistungen.some((l) => welche.includes(l));

  // Was schon ausgewählt ist, bleibt: von vorhin, nach dem Neuladen oder aus der Zeit, bevor das Skript geladen war.
  // Die Vorauswahl aus der Adresse kommt einmal dazu. Danach gilt nur noch, was im Formular steht, auch nach der Zurück-Taste.
  useLayoutEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const da = new FormData(form);
    const adresse = window.location.search;
    const neu = vorwahlAus(adresse);
    vorgabe = { adresse, objektart: neu.objektart || vorher.objektart, ort: neu.ort || vorher.ort };
    const wieder = Object.keys(werte).length > 0;
    const dazu = (wieder ? !eingetragen && adresse !== vorher.adresse : !da.has("leistungen")) ? neu.leistungen : [];
    window.history.replaceState({ ...window.history.state, [EINGETRAGEN]: true }, "");
    setLeistungen([...new Set([...da.getAll("leistungen").map(String), ...dazu])]);
    const objekt = String(da.get("objektart") ?? "");
    setObjektart((!objekt || objekt === vorher.objektart ? neu.objektart : "") || objekt);
    const ort = form.elements.namedItem("ort");
    if (ort instanceof HTMLInputElement && neu.ort && (!ort.value || ort.value === vorher.ort)) ort.value = neu.ort;
    setKanal(da.get("kanal") as Kanal);
    setStart(String(da.get("start") ?? ""));
    setAlles(Boolean(form.dataset.alles));
    setSchritt(unterwegs ? 3 : schrittAusAdresse(form));
  }, [formRef, werte, vorher, eingetragen, unterwegs]);

  // Die Zurück-Taste des Browsers geht einen Schritt zurück, statt das Formular zu verlassen.
  useEffect(() => {
    const zurueck = () => {
      // Der Link zum Rückruf auf derselben Seite ändert den Schritt nicht.
      if (window.location.hash && !window.location.hash.startsWith(ANKER)) return;
      gewechselt.current = "zurueck";
      setSchritt(schrittAusAdresse(formRef.current));
    };
    window.addEventListener("popstate", zurueck);
    return () => window.removeEventListener("popstate", zurueck);
  }, [formRef]);

  useEffect(() => {
    const wie = gewechselt.current;
    if (!wie) return;
    gewechselt.current = "";
    const zumAnfang = () => formRef.current?.scrollIntoView({ block: "start" });
    zumAnfang();
    if (springeZumFehler(formRef.current)) return;
    titel.current[schritt - 1]?.focus({ preventScroll: true });
    if (wie === "vor") return;
    // Nach der Zurück-Taste holt der Browser kurz darauf die alte Stelle der Seite zurück. Danach noch einmal zum Anfang.
    let bild = requestAnimationFrame(() => {
      bild = requestAnimationFrame(zumAnfang);
    });
    return () => cancelAnimationFrame(bild);
  }, [formRef, schritt]);

  /** Jeder Schritt vorwärts bekommt einen eigenen Eintrag im Verlauf. Ein Sprung zu einem Fehler ersetzt den aktuellen. */
  function geheZu(n: SchrittNr, sprung = false) {
    if (sprung || window.location.hash !== `${ANKER}${schritt}`) window.history.replaceState(null, "", `${ANKER}${sprung ? n : schritt}`);
    if (!sprung) window.history.pushState({ [VON_SCHRITT]: schritt }, "", `${ANKER}${n}`);
    gewechselt.current = "vor";
    setSchritt(n);
  }

  /** Der Knopf „Zurück“. Kam dieser Schritt nicht über „Weiter“, führt der Verlauf auf eine andere Seite. Dann nur den Schritt wechseln. */
  function zurueck() {
    if (window.history.state?.[VON_SCHRITT]) return window.history.back();
    window.history.replaceState(null, "", `${ANKER}${schritt - 1}`);
    gewechselt.current = "zurueck";
    setSchritt((schritt - 1) as SchrittNr);
  }

  function weiter() {
    if (!formRef.current) return;
    const { fehler } = pruefeAnfrage(new FormData(formRef.current));
    const hier = Object.fromEntries(Object.entries(fehler).filter(([feld]) => SCHRITT_VON[feld] === schritt));
    if (Object.keys(hier).length) return zeige(hier);
    setFehler({});
    if (schritt < 3) geheZu((schritt + 1) as SchrittNr);
  }

  async function absenden(e: FormEvent) {
    e.preventDefault();
    if (schritt < 3 && !alles) return weiter();
    const falsch = await sende();
    const erstes = Math.min(...Object.keys(falsch ?? {}).map((feld) => SCHRITT_VON[feld] ?? 3), 3) as SchrittNr;
    if (falsch && erstes < schritt) geheZu(erstes, true);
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
    <FormularKontext value={kontext}>
      <form
        ref={formRef}
        id={FORM_ID}
        className="formular"
        data-bereit={bereit || undefined}
        data-alles={alles || undefined}
        aria-label="Angebot anfragen"
        {...attribute}
        onSubmit={absenden}
      >
        {bereit ? null : <script dangerouslySetInnerHTML={{ __html: NOTFALL }} />}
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
            onWahl={(v, an) => setLeistungen(an ? [...leistungen, v] : leistungen.filter((l) => l !== v))}
          />
          <Auswahl name="objektart" typ="radio" label="Um was für ein Gebäude geht es?" wahl={OBJEKTARTEN} spalten={3} gewaehlt={[objektart]} onWahl={setObjektart} />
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
          {passt(FUER.wunsch) ? <Eingabe name="wunsch" label={alleFragen ? "Etwas anderes: Was brauchen Sie?" : "Was brauchen Sie?"} maxLength={300} /> : null}
          {objektart === "sonstiges" || alleFragen ? (
            <Eingabe
              name="gebaeude"
              label={alleFragen ? "Etwas anderes: Was für ein Gebäude ist es?" : "Was für ein Gebäude ist es?"}
              hinweis="Zum Beispiel Vereinsheim, Schule oder Halle."
              maxLength={120}
              className="feld--schmal"
            />
          ) : null}
          {objektart === "wohnanlage" || alleFragen ? (
            <Eingabe name="haeuser" label={alleFragen ? "Wohnanlage: Wie viele Häuser sind es?" : "Wie viele Häuser sind es?"} maxLength={80} className="feld--schmal" />
          ) : null}
          {passt(FUER.flaeche) ? <Auswahl name="flaeche" typ="radio" label="Wie groß ist die Fläche ungefähr?" wahl={FLAECHEN} spalten={3} /> : null}
          {passt(FUER.haus) ? (
            <div className="formular__paar formular__paar--kurz">
              <Eingabe name="etagen" label="Etagen" maxLength={80} />
              <Eingabe name="wohnungen" label="Wohnungen" maxLength={80} />
            </div>
          ) : null}
          {passt(FUER.anzahl) ? <Eingabe name="anzahl" label="Wie viele Fenster oder Raffstores ungefähr?" maxLength={80} className="feld--schmal" /> : null}
          {passt(FUER.hoehe) ? <Auswahl name="hoehe" typ="radio" label="Wie hoch liegen die Flächen?" wahl={HOEHEN} spalten={2} /> : null}
          {passt(FUER.aussen) ? <Eingabe name="aussen" label="Welche Flächen draußen sind es?" hinweis="Zum Beispiel 40 Meter Gehweg und 8 Stellplätze." maxLength={300} /> : null}
          {passt(FUER.raeumen) ? <Eingabe name="raeumen" label="Was soll geräumt werden?" hinweis="Zum Beispiel ein Keller und drei Zimmer im 2. Stock." maxLength={300} /> : null}
          <div className="formular__paar">
            {alleFragen || leistungen.some((l) => !OHNE_TURNUS.includes(l)) ? <Liste name="intervall" label="Wie oft?" wahl={INTERVALLE} /> : null}
            <Liste name="start" label="Ab wann?" wahl={STARTS} onWahl={setStart} />
            {start === "termin" ? <Eingabe name="termin" label="Welcher Termin?" hinweis="Zum Beispiel 15. März oder Ende Mai." maxLength={80} /> : null}
          </div>
          <Dateien id="anfrage-dateien" />
          <Textfeld
            name="nachricht"
            label="Was sollten wir noch wissen?"
            hinweis={`Zum Beispiel ${objektart === "wohnanlage" ? "Adressen weiterer Häuser, Zugang oder gewünschte Zeiten" : "Zugang, gewünschte Zeiten oder Besonderheiten"}.`}
            rows={4}
            maxLength={2000}
          />
          <div className="formular__knoepfe nur-js">
            <button type="button" className="btn btn--orange" onClick={weiter}>
              Weiter
            </button>
            <button type="button" className="btn btn--linie" onClick={zurueck}>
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
              maxLength={60}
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
            <DateienStand />
            <Sendefehler text={meldung} />
            <div className="formular__knoepfe">
              <button type="submit" className="btn btn--orange" aria-disabled={sendet || undefined}>
                {sendet ? "Wird gesendet" : "Anfrage senden"}
              </button>
              <button type="button" className="btn btn--linie nur-js" onClick={zurueck}>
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
