"use client";

import Link from "next/link";
import { Eingabe, Falle, FormularKontext, Sendefehler, Textfeld } from "@/components/anfrage/Felder";
import { useFormular } from "@/components/anfrage/useFormular";
import { pruefeBewerbung } from "@/lib/anfrage/pruefen";
import "./formular.css";

/** Kurze Bewerbung ohne Unterlagen. */
export function Bewerbung() {
  const { formRef, fehler, sendet, meldung, sende, attribute } = useFormular(pruefeBewerbung);
  return (
    <FormularKontext value={{ id: "bewerbung", fehler }}>
      <form
        ref={formRef}
        className="formular"
        aria-label="Bewerbung"
        {...attribute}
        onSubmit={(e) => {
          e.preventDefault();
          void sende();
        }}
      >
        <input type="hidden" name="art" value="bewerbung" />
        <div className="formular__felder">
          <Eingabe name="name" label="Ihr Name" autoComplete="name" autoCapitalize="words" enterKeyHint="next" maxLength={120} required />
          <div className="formular__paar">
            <Eingabe name="telefon" label="Telefonnummer" type="tel" autoComplete="tel" enterKeyHint="next" maxLength={40} required />
            <Eingabe name="email" label="E-Mail-Adresse" type="email" autoComplete="email" enterKeyHint="next" maxLength={254} freiwillig />
          </div>
          <Textfeld
            name="text"
            label="Ein paar Sätze über Sie"
            hinweis="Zum Beispiel: Was haben Sie bisher gemacht? Wann und wie viele Stunden möchten Sie arbeiten?"
            rows={6}
            maxLength={4000}
            required
          />
          <Falle />
          <p className="formular__text">
            Wir verwenden Ihre Angaben nur für Ihre Bewerbung. Bitte schicken Sie uns hier keine Angaben zur Gesundheit. Mehr dazu in der{" "}
            <Link href="/datenschutz" className="link">
              Datenschutzerklärung
            </Link>
            .
          </p>
          <div>
            <Sendefehler text={meldung} />
            <button type="submit" className="btn btn--orange" aria-disabled={sendet || undefined}>
              {sendet ? "Wird gesendet" : "Bewerbung senden"}
            </button>
          </div>
        </div>
      </form>
    </FormularKontext>
  );
}
