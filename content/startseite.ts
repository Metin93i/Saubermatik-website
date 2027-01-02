import type { FaqItem } from "@/lib/seo/jsonld";

/** Tag der letzten inhaltlichen Änderung der Startseite. Steht in der Sitemap. */
export const STARTSEITE_STAND = "2027-01-01";

/** Fragen auf der Startseite. Sie stehen sichtbar auf der Seite und in den strukturierten Daten. */
export const STARTSEITE_FRAGEN: readonly FaqItem[] = [
  {
    question: "Was kostet die Gebäudereinigung?",
    answer:
      "Der Preis einer Gebäudereinigung hängt von Fläche, Häufigkeit und Zustand ab. Schicken Sie uns Fotos und die ungefähre Größe. Danach bekommen Sie ein schriftliches Angebot. Es ist kostenlos und unverbindlich. Rechenbeispiele mit Marktwerten stehen in den Ratgebern zur [Büroreinigung](/wissen/kosten-bueroreinigung) und zur [Treppenhausreinigung](/wissen/kosten-treppenhausreinigung).",
  },
  {
    question: "Wie schnell bekomme ich eine Antwort?",
    answer:
      "In der Regel innerhalb eines Werktags. Per Telefon und WhatsApp erreichen Sie uns Montag bis Samstag von 8 bis 22 Uhr. Das Formular können Sie jederzeit senden.",
  },
  {
    question: "Beauftrage ich die Reinigungsfirma direkt?",
    answer: "Ja. Saubermatik Reinigungsservice aus Meßstetten schreibt das Angebot und reinigt auch selbst. Wir sind kein Vermittlungsportal.",
  },
  {
    question: "Wo sind Sie im Einsatz?",
    answer:
      "Regelmäßige Reinigung übernehmen wir im Zollernalbkreis, in Rottweil und Umgebung, zum Beispiel in [Albstadt](/standorte/albstadt), [Balingen](/standorte/balingen), [Rottweil](/standorte/rottweil) und [Hechingen](/standorte/hechingen). Größere Aufträge wie Glas, Fassade oder Raffstore übernehmen wir auch weiter weg, zum Beispiel in Stuttgart oder am Bodensee.",
  },
  {
    question: "Reinigen Sie auch bei Privatleuten?",
    answer:
      "Ja. Wir putzen Fenster, pflegen Gärten, reinigen Raffstores, machen die Grundreinigung beim Umzug und entrümpeln. Das Angebot ist kostenlos.",
  },
  {
    question: "Was ist SecureOps?",
    answer:
      "SecureOps ist unser Kundenportal. Es hat zwei Funktionen: Melden per QR-Code und jede Meldung mit Status sehen. Sie kaufen keine Software. SecureOps gehört zu unserer Leistung, den Umfang vereinbaren wir je Objekt.",
  },
];
