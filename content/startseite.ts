import type { FaqItem } from "@/lib/seo/jsonld";

/** Tag der letzten inhaltlichen Änderung der Startseite. Steht in der Sitemap. */
export const STARTSEITE_STAND = "2026-12-23";

/** Fragen auf der Startseite. Sie stehen sichtbar auf der Seite und in den strukturierten Daten. */
export const STARTSEITE_FRAGEN: readonly FaqItem[] = [
  {
    question: "Was kostet die Gebäudereinigung?",
    answer:
      "Das hängt von Objekt, Fläche und Turnus ab. Wir sehen uns das Objekt kostenlos an. Danach bekommen Sie ein schriftliches, unverbindliches Angebot.",
  },
  {
    question: "Wie schnell bekomme ich eine Antwort?",
    answer:
      "In der Regel innerhalb eines Werktags. Per Telefon und WhatsApp erreichen Sie uns Montag bis Samstag von 8 bis 22 Uhr. Das Formular können Sie jederzeit senden.",
  },
  {
    question: "Wer ist mein Ansprechpartner?",
    answer: "Der Inhaber persönlich, vom Angebot bis zum laufenden Betrieb. Sie landen nicht in einem Callcenter.",
  },
  {
    question: "Wo sind Sie im Einsatz?",
    answer:
      "Regelmäßige Reinigung übernehmen wir im Zollernalbkreis und in der Nachbarschaft, zum Beispiel in Sigmaringen, Rottweil, Hechingen und Tübingen. Größere Aufträge wie Glas, Fassade oder Raffstore übernehmen wir auch weiter weg, zum Beispiel in Stuttgart oder am Bodensee.",
  },
  {
    question: "Reinigen Sie auch Raffstores an Privathäusern?",
    answer:
      "Ja. Wir reinigen jede Lamelle einzeln mit weichen Bürsten und entmineralisiertem Wasser, ohne Hochdruck. Sinnvoll ist das ein- bis zweimal im Jahr.",
  },
  {
    question: "Was ist SecureOps?",
    answer:
      "SecureOps ist unser Kundenportal. Es hat drei Funktionen: Melden per QR-Code, Anfragen mit Status und Dokumente wie Protokolle als PDF. Sie kaufen keine Software. SecureOps gehört zu unserer Leistung, den Umfang vereinbaren wir je Objekt.",
  },
];
