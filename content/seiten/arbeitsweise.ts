import type { PageContent } from "@/content/types";

export const ARBEITSWEISE: PageContent = {
  path: "/qualitaetsmanagement",
  meta: {
    title: "So arbeiten wir: Qualität in der Reinigung",
    description:
      "Schriftlicher Plan, eigene Kontrolle in Anlehnung an DIN EN 13549 und klare Meldewege: So arbeitet Saubermatik vom ersten Gespräch bis zum laufenden Betrieb.",
  },
  crumb: "So arbeiten wir",
  h1: "So arbeiten wir",
  lead:
    "Saubermatik hält schriftlich fest, was gereinigt wird und wie oft. Danach prüfen wir unsere Arbeit selbst und bessern nach, wenn etwas nicht passt. Auf Wunsch bekommen Sie zu den Einsätzen ein Protokoll als PDF.",
  sections: [
    {
      id: "ablauf",
      title: "Von der Anfrage bis zum Alltag",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Anfrage", text: "Sie beschreiben kurz, worum es geht. Wir antworten in der Regel innerhalb eines Werktags." },
            { title: "Besichtigung", text: "Wir sehen uns das Objekt an, notieren Flächen und hören zu. Das ist kostenlos." },
            { title: "Angebot", text: "Sie bekommen ein schriftliches Angebot. Darin steht, was wir tun, wie oft und was es kostet." },
            { title: "Start", text: "Schlüssel, Zeiten und Meldewege klären wir vorher. Vor dem Start halten wir schriftlich fest, wie es bei Urlaub oder Krankheit weitergeht." },
            { title: "Laufender Betrieb", text: "Wir arbeiten nach Plan, prüfen uns selbst und passen den Plan an, wenn sich Ihr Bedarf ändert." },
          ],
        },
      ],
    },
    {
      id: "qualitaet",
      title: "Woran messen wir Qualität?",
      blocks: [
        {
          kind: "angaben",
          items: [
            { term: "Am Plan", text: "Der Plan sagt, was sauber sein soll. In der Branche heißt er Leistungsverzeichnis. Ohne ihn gibt es nur Meinungen." },
            { term: "An der Kontrolle", text: "Wir prüfen die Ergebnisse in Anlehnung an DIN EN 13549. Die Norm beschreibt, wie man Reinigung nachvollziehbar bewertet." },
            { term: "Am Glas", text: "Streifenfreiheit prüfen wir selbst und arbeiten nach. Eine Garantiezusage geben wir nicht." },
            { term: "Am Protokoll", text: "Auf Wunsch halten wir Einsätze als Protokoll (PDF) fest. Den Umfang vereinbaren wir je Objekt." },
          ],
        },
      ],
    },
    {
      id: "fehler",
      title: "Was passiert, wenn etwas nicht passt?",
      blocks: [
        {
          kind: "text",
          text: "Fehler kommen vor. Entscheidend ist, was danach geschieht.",
        },
        {
          kind: "schritte",
          items: [
            { title: "Sie melden es", text: "Per Telefon, WhatsApp oder über den QR-Code im Objekt." },
            { title: "Wir sehen es uns an", text: "Wir klären, was los war und was zu tun ist." },
            { title: "Wir bessern nach", text: "Was wir übersehen haben, holen wir nach." },
            { title: "Wir ändern den Ablauf", text: "Kommt etwas öfter vor, passen wir den Plan an. Sonst passiert es wieder." },
          ],
        },
      ],
    },
    {
      id: "hygiene",
      title: "Vier Farben für vier Bereiche",
      blocks: [
        {
          kind: "text",
          text: "Damit nichts verschleppt wird, hat jeder Bereich seine eigene Tuchfarbe.",
        },
        {
          kind: "tuecher",
          items: [
            { farbe: "rot", title: "Rot", text: "WC und Sanitär" },
            { farbe: "gelb", title: "Gelb", text: "Waschbecken" },
            { farbe: "blau", title: "Blau", text: "Möbel und Flächen" },
            { farbe: "gruen", title: "Grün", text: "Küche und Pausenraum" },
          ],
        },
        {
          kind: "text",
          text: "Reinigungs- und Desinfektionsmittel stimmen wir auf Ihre Flächen ab.",
        },
      ],
    },
    {
      id: "sicherheit",
      title: "Sicher in der Höhe",
      blocks: [
        {
          kind: "text",
          text: "Arbeiten in der Höhe führen wir mit persönlicher Schutzausrüstung gegen Absturz aus. Dafür sind wir geschult nach DGUV 112-198 und DGUV 112-199. Viele Glasflächen reinigen wir vom Boden aus mit der Teleskopstange. Was am Gebäude nötig ist, klären wir bei der Besichtigung.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Bleibt die Qualität auch nach den ersten Wochen gut?",
      answer: "Dafür gibt es den Plan und die eigene Kontrolle. Wir prüfen unsere Arbeit auch im laufenden Betrieb. Passt etwas nicht, bessern wir nach und ändern den Ablauf, wenn es öfter vorkommt.",
    },
    {
      question: "Was ist im Preis enthalten und was kostet extra?",
      answer: "Das steht im schriftlichen Angebot: was wir tun, wie oft und was es kostet. Dort steht auch, was nach Verbrauch abgerechnet wird, zum Beispiel Seife und Papier.",
    },
    {
      question: "Geben Sie eine Garantie auf das Ergebnis?",
      answer: "Nein, eine Garantiezusage geben wir nicht. Wir prüfen unsere Arbeit selbst und bessern nach, wenn etwas nicht passt.",
    },
    {
      question: "Sind Sie nach DIN EN 13549 zertifiziert?",
      answer: "Nein. Wir orientieren uns an dieser Norm, wenn wir Ergebnisse prüfen. Ein Zertifikat ist damit nicht verbunden.",
    },
    {
      question: "Wie bekomme ich Nachweise?",
      answer: "Auf Wunsch halten wir die Einsätze in einem Protokoll fest. Sie bekommen es als PDF.",
    },
  ],
  cta: { title: "Was ist Ihnen wichtig?", text: "Erzählen Sie es uns. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2027-01-01",
};
