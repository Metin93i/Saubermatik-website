import type { Metadata } from "next";
import { Seitenkopf } from "@/components/ui/Seitenkopf";
import { Zeilen } from "@/components/ui/Zeilen";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  description: "Diese Adresse gibt es auf saubermatik-reinigung.de nicht.",
};

const WEITER = [
  { href: "/leistungen", title: "Leistungen", line: "Was wir reinigen und pflegen." },
  { href: "/standorte", title: "Einsatzgebiet", line: "Wo wir arbeiten." },
  { href: "/wissen", title: "Ratgeber", line: "Antworten auf Fragen vor dem Auftrag." },
  { href: "/kontakt", title: "Kontakt", line: "Anfragen, anrufen oder schreiben." },
];

export default function NotFound() {
  return (
    <div className="inhaltsseite">
      <Seitenkopf
        crumbs={[
          { name: "Startseite", path: "/" },
          { name: "Nicht gefunden", path: "/404" },
        ]}
        title="Diese Seite gibt es nicht"
        lead="Vielleicht hat sich die Adresse geändert oder es ist ein Tippfehler darin. Hier geht es weiter."
        size="lang"
      />
      <section className="abschnitt bg-weiss" aria-label="Hier geht es weiter">
        <div className="wrap">
          <Zeilen items={WEITER} level={2} />
        </div>
      </section>
    </div>
  );
}
