"use client";

import Link from "next/link";
import { Auswahl, Eingabe, Falle, FormularKontext, Sendefehler } from "@/components/anfrage/Felder";
import { useFormular } from "@/components/anfrage/useFormular";
import { ZEITEN } from "@/lib/anfrage/felder";
import { pruefeRueckruf } from "@/lib/anfrage/pruefen";
import "./formular.css";

/** Kurzes Formular: Name, Nummer, passende Zeit. */
export function Rueckruf() {
  const { formRef, fehler, sendet, meldung, sende, attribute } = useFormular(pruefeRueckruf);
  return (
    <FormularKontext value={{ id: "rueckruf", fehler }}>
      <form
        ref={formRef}
        className="formular"
        aria-label="Rückruf anfordern"
        {...attribute}
        onSubmit={(e) => {
          e.preventDefault();
          void sende();
        }}
      >
        <input type="hidden" name="art" value="rueckruf" />
        <div className="formular__felder">
          <div className="formular__paar">
            <Eingabe name="name" label="Ihr Name" autoComplete="name" autoCapitalize="words" enterKeyHint="next" maxLength={120} required />
            <Eingabe name="telefon" label="Telefonnummer" type="tel" autoComplete="tel" enterKeyHint="next" maxLength={40} required />
          </div>
          <Auswahl name="zeit" typ="radio" label="Wann passt es Ihnen?" freiwillig wahl={ZEITEN} spalten={3} />
          <Eingabe name="thema" label="Worum geht es?" freiwillig enterKeyHint="send" maxLength={300} />
          <Falle />
          <p className="formular__text">
            Wir verwenden Ihre Nummer nur für diesen Rückruf. Mehr dazu in der{" "}
            <Link href="/datenschutz" className="link">
              Datenschutzerklärung
            </Link>
            .
          </p>
          <div>
            <Sendefehler text={meldung} />
            <button type="submit" className="btn btn--orange" aria-disabled={sendet || undefined}>
              {sendet ? "Wird gesendet" : "Rückruf anfordern"}
            </button>
          </div>
        </div>
      </form>
    </FormularKontext>
  );
}
