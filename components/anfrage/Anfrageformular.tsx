"use client";

import { useEffect, useEffectEvent, useLayoutEffect, useState, type FormEvent } from "react";
import { fertigeDateien, leereAblage } from "@/components/anfrage/ablage";
import { Dateien, DateienStand } from "@/components/anfrage/Dateien";
import { Auswahl, DatenschutzLink, Eingabe, Falle, FormularKontext, Sendefehler, Textfeld } from "@/components/anfrage/Felder";
import { beobachteStand, liesStand } from "@/components/anfrage/stand";
import { useFormular, zeigeMeldung } from "@/components/anfrage/useFormular";
import { LEISTUNGEN, OBJEKTARTEN } from "@/lib/anfrage/felder";
import { pruefeAnfrage } from "@/lib/anfrage/pruefen";

/** Merkt im Verlauf, dass die Vorauswahl dieser Adresse schon im Formular steht. */
const EINGETRAGEN = "vorwahlEingetragen";
const FORM_ID = "kontakt-anfrage";
/** Unter diesem Namen merkt sich useFormular Eingaben und Stand. */
const ID = "anfrage";

/** Dann war ein Foto beim Absenden noch nicht fertig und lässt sich nicht lesen. Welches, steht direkt darüber. */
const OHNE_DATEI = "Ihre Anfrage ist noch nicht gesendet. Sie können sie auch ohne diese Datei senden.";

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

/**
 * Anfrage auf einer Seite: Alle Felder sind sofort zu sehen. Pflicht sind nur Leistung, Name und Telefon oder E-Mail.
 * Ohne JavaScript geht das Formular direkt an den Server.
 */
export function Anfrageformular() {
  const { bereit, formRef, werte, sendet, meldung, sende, kontext, attribute } = useFormular({
    id: ID,
    pruefe: pruefeAnfrage,
    ergaenze: async (fd) => {
      const { dateien, hinweis } = await fertigeDateien();
      fd.delete("dateien");
      dateien.forEach((d) => fd.append("dateien", d));
      return hinweis ? OHNE_DATEI : "";
    },
    onGesendet: leereAblage,
  });
  const [vorher] = useState(() => vorgabe);
  const [eingetragen] = useState(() => typeof window !== "undefined" && Boolean(window.history.state?.[EINGETRAGEN]));
  const [leistungen, setLeistungen] = useState<readonly string[]>(werte.leistungen ?? []);
  const [objektart, setObjektart] = useState(werte.objektart?.[0] ?? "");

  // Was schon ausgewählt ist, bleibt: von vorhin, nach dem Neuladen oder aus der Zeit, bevor das Skript geladen war.
  // Die Vorauswahl aus der Adresse kommt einmal dazu. Danach gilt nur noch, was im Formular steht, auch nach der Zurück-Taste.
  useLayoutEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const da = new FormData(form);
    const adresse = window.location.search;
    const neu = vorwahlAus(adresse);
    /** Darf die neue Vorauswahl hier hinein? Nur in ein leeres Feld oder statt der alten Vorauswahl. */
    const frei = (steht: string, alt: string) => !steht || (!eingetragen && steht === alt);
    const wieder = Object.keys(werte).length > 0;
    const dazu = (wieder ? !eingetragen && adresse !== vorher.adresse : !da.has("leistungen")) ? neu.leistungen : [];
    window.history.replaceState({ ...window.history.state, ...{ [EINGETRAGEN]: true } }, "");
    setLeistungen([...new Set([...da.getAll("leistungen").map(String), ...dazu])]);
    const gewaehlt = String(da.get("objektart") ?? "");
    const objekt = neu.objektart && frei(gewaehlt, vorher.objektart) ? neu.objektart : gewaehlt;
    setObjektart(objekt);
    const ort = form.elements.namedItem("ort") as HTMLInputElement;
    if (neu.ort && frei(ort.value, vorher.ort)) ort.value = neu.ort;
    vorgabe = {
      adresse,
      objektart: objekt === neu.objektart ? objekt : vorher.objektart,
      ort: ort.value === neu.ort ? ort.value : vorher.ort,
    };
  }, [formRef, werte, vorher, eingetragen]);

  // Das Senden ist gescheitert, während eine andere Seite offen war. Dann die Meldung zeigen.
  const zurMeldung = useEffectEvent(() => zeigeMeldung(formRef.current));
  useEffect(
    () =>
      beobachteStand((id) => {
        if (id === ID && liesStand(id).meldung) zurMeldung();
      }),
    [],
  );

  async function absenden(e: FormEvent) {
    e.preventDefault();
    await sende();
  }

  return (
    <FormularKontext value={kontext}>
      <form ref={formRef} id={FORM_ID} className="formular formular__felder" data-bereit={bereit || undefined} aria-label="Angebot anfragen" {...attribute} onSubmit={absenden}>
        <input type="hidden" name="art" value="anfrage" />
        <Auswahl
          name="leistungen"
          typ="checkbox"
          label="Welche Leistung brauchen Sie?"
          hinweis="Bitte mindestens eine wählen. Mehrere sind möglich."
          wahl={LEISTUNGEN}
          spalten={3}
          gewaehlt={leistungen}
          onWahl={(v, an) => setLeistungen(an ? [...leistungen, v] : leistungen.filter((l) => l !== v))}
        />
        <Textfeld name="nachricht" label="Ihre Nachricht" freiwillig hinweis="Zum Beispiel was gereinigt werden soll, wie oft und ab wann." rows={5} maxLength={2000} />
        <div className="formular__paar">
          <Eingabe name="name" label="Ihr Name" autoComplete="name" autoCapitalize="words" maxLength={120} required />
          <Eingabe name="firma" label="Firma oder Verwaltung" freiwillig autoComplete="organization" maxLength={160} />
        </div>
        <div className="formular__paar">
          <Eingabe name="telefon" label="Telefonnummer" hinweis="Telefon oder E-Mail: Eines reicht." type="tel" autoComplete="tel" maxLength={60} />
          <Eingabe name="email" label="E-Mail-Adresse" hinweis="E-Mail oder Telefon: Eines reicht." type="email" autoComplete="email" maxLength={254} />
        </div>
        <div className="formular__paar">
          <Eingabe name="strasse" label="Straße und Hausnummer" freiwillig autoComplete="street-address" maxLength={120} />
          <Eingabe name="ort" label="PLZ und Ort" freiwillig autoComplete="address-level2" maxLength={80} />
        </div>
        <Auswahl name="objektart" typ="radio" freiwillig label="Um was für ein Gebäude geht es?" wahl={OBJEKTARTEN} spalten={3} gewaehlt={[objektart]} onWahl={setObjektart} />
        <Dateien id="anfrage-dateien" />
        <Falle />
        <p className="formular__text">
          Wir verwenden Ihre Angaben, um Ihre Anfrage zu bearbeiten und ein Angebot zu erstellen. Mehr dazu in der <DatenschutzLink />.
        </p>
        <div>
          <DateienStand />
          <Sendefehler text={meldung} />
          <div className="formular__knoepfe">
            <button type="submit" className="btn btn--orange" aria-disabled={sendet || undefined}>
              {sendet ? "Wird gesendet" : "Anfrage kostenlos senden"}
            </button>
          </div>
          <p className="formular__klein">Kostenlos und unverbindlich.</p>
        </div>
      </form>
    </FormularKontext>
  );
}
