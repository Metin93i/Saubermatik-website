import type { GuideContent } from "@/content/types";

export const firmaWechseln: GuideContent = {
  slug: "reinigungsfirma-wechseln",
  path: "/wissen/reinigungsfirma-wechseln",
  line: "Frist, Zeitplan und Checkliste für die Übergabe.",
  meta: {
    title: "Reinigungsfirma wechseln: Ablauf und Fristen",
    description:
      "Reinigungsfirma wechseln in Büro, Praxis oder Wohnhaus: Mängel melden, Kündigungsfrist finden, Zeitplan in acht Schritten und Checkliste zur Übergabe.",
  },
  crumb: "Reinigungsfirma wechseln",
  h1: "Reinigungsfirma wechseln: So klappt es ohne Lücke",
  lead:
    "Der Wechsel der Reinigungsfirma klappt ohne Lücke, wenn Sie die neue Firma auswählen, bevor Sie der alten kündigen. Lesen Sie zuerst im Vertrag nach, welche Laufzeit und welche Kündigungsfrist gelten. Legen Sie dann Plan, Schlüssel und Starttag schriftlich fest.",
  bild: { modell: "buero" },
  sections: [
    {
      id: "maengel",
      title: "Sollte man Mängel zuerst melden?",
      blocks: [
        {
          kind: "text",
          text: [
            "Melden Sie der Reinigungsfirma Mängel schriftlich, bevor Sie wechseln. Setzen Sie eine Frist zum Nachbessern. Vielleicht ist das Problem damit gelöst. Wenn nicht, haben Sie einen Nachweis.",
            "Die Frist zählt auch beim Geld. Das Oberlandesgericht Hamm entschied am 19. April 2024 über eine offene Rechnung (12 U 9/23). Der Kunde wollte weniger bezahlen, weil aus seiner Sicht zu wenig geleistet wurde. Er hatte aber keine Frist zum Nachbessern gesetzt. Deshalb musste er alles bezahlen.",
            "Das gehört in die Nachricht:",
          ],
        },
        {
          kind: "liste",
          items: [
            "Raum und Tag",
            "Was vereinbart war und was fehlt",
            "Ein Foto, wenn man den Mangel sehen kann",
            "Das Datum, bis wann nachgebessert sein soll",
          ],
        },
      ],
    },
    {
      id: "kuendigung",
      title: "Welche Frist gilt für die\u00a0Kündigung?",
      blocks: [
        {
          kind: "text",
          text: [
            "Für die Kündigung einer Reinigungsfirma gilt zuerst die Frist im Vertrag. Steht dort nichts, gilt das Gesetz. Dann kommt es auf die Art des Vertrags an.",
            "Nach dem Urteil des Oberlandesgerichts Hamm ist ein Reinigungsvertrag in der Regel ein Werkvertrag. Die Firma schuldet dann saubere Räume und nicht eine Zahl von Stunden.",
          ],
        },
        {
          kind: "angaben",
          items: [
            { term: "Frist im Vertrag", text: "Sie geht in der Regel vor. Prüfen Sie auch, ob sich der Vertrag von allein verlängert." },
            {
              term: "Werkvertrag ohne Frist",
              text: "Sie können jederzeit kündigen. Die Firma kann aber weiter Geld verlangen. Abgezogen wird, was sie spart oder mit anderer Arbeit verdient. Das Gesetz vermutet: Für die Arbeit, die noch nicht erledigt ist, stehen der Firma 5 Prozent der Vergütung zu (§ 648 BGB).",
            },
            {
              term: "Dienstvertrag ohne Frist",
              text: "Ist die Vergütung nach Monaten bemessen, kündigen Sie spätestens am 15. zum Ende des Monats (§ 621 BGB).",
            },
            {
              term: "Wichtiger Grund",
              text: "Dann geht es ohne Frist. Es muss für Sie unzumutbar sein, den Vertrag weiterzuführen. Verletzt die Firma ihre Pflichten, müssen Sie meist zuerst eine Frist setzen oder abmahnen. Beim Werkvertrag steht das in den §§ 648a und 314 BGB.",
            },
          ],
        },
        {
          kind: "hinweis",
          text: "Welche Regel gilt, hängt von Ihrem Vertrag ab. Lassen Sie ihn im Zweifel rechtlich prüfen.",
        },
      ],
    },
    {
      id: "zeitplan",
      title: "Zeitplan: Der Wechsel in acht Schritten",
      layout: "breit",
      blocks: [
        {
          kind: "text",
          text: "Planen Sie den Wechsel der Reinigungsfirma rückwärts, vom letzten Tag des alten Vertrags aus. Der neue Vertrag beginnt direkt danach. So vermeiden Sie eine Lücke und doppelte Kosten.",
        },
        {
          kind: "schritte",
          items: [
            { title: "Vertrag lesen", text: "Notieren Sie, wann er endet und bis wann Sie kündigen müssen." },
            { title: "Räume auflisten", text: "Was soll wie oft gereinigt werden? Ein [Muster](/wissen/reinigungsangebote-vergleichen#muster) steht im Ratgeber." },
            { title: "Räume zeigen", text: "Jede neue Firma sollte die Räume kennen, bevor sie rechnet. Das geht vor Ort oder mit Fotos und Maßen." },
            { title: "Firma auswählen", text: "Vergleichen Sie Umfang, Zeit und Preis. Halten Sie den Starttag schriftlich fest." },
            { title: "Kündigen", text: "Schriftlich, mit Datum und rechtzeitig. Bitten Sie um eine Bestätigung." },
            { title: "Übergabe planen", text: "Legen Sie Termine für den Rundgang und die Schlüssel fest." },
            { title: "Letzter Tag", text: "Die alte Firma gibt die Schlüssel zurück und holt ihre Geräte ab." },
            { title: "Erster Tag", text: "Die neue Firma kennt Plan, Zugang und Meldeweg." },
          ],
        },
      ],
    },
    {
      id: "uebergabe",
      title: "Checkliste für die Übergabe",
      layout: "breit",
      blocks: [
        {
          kind: "text",
          text: "Beim Wechsel der Reinigungsfirma übergeben Sie Schlüssel, Zugang, Plan und Räume. Haken Sie jeden Punkt mit beiden Firmen ab.",
        },
        {
          kind: "tabelle",
          caption: "Checkliste: Übergabe beim Wechsel der Reinigungsfirma",
          head: ["Punkt", "Mit der alten Firma", "Mit der neuen Firma"],
          rows: [
            ["Schlüssel und Karten", "Zurücknehmen, zählen, bestätigen", "Zahl, Datum und Empfänger aufschreiben"],
            ["Alarmanlage", "Zugang sperren oder Code ändern", "Bedienung zeigen, eigenen Code vergeben"],
            ["Geräte und Mittel", "Abholen lassen, was der Firma gehört", "Lagerplatz, Wasser und Strom zeigen"],
            ["Seife und Papier", "Bestand aufschreiben", "Klären, wer nachbestellt"],
            ["Zustand der Räume", "Gemeinsam ansehen, Schäden notieren", "Stand am ersten Tag festhalten"],
            ["Plan", "Offene Arbeiten klären, zum Beispiel Fenster", "Raumliste übergeben, in Praxen auch den Hygieneplan"],
            ["Kontakt", "Letzte Rechnung klären", "Telefonnummern austauschen, auch für die Vertretung"],
          ],
        },
      ],
    },
    {
      id: "vertrag",
      title: "Was gehört in den neuen Vertrag?",
      blocks: [
        {
          kind: "text",
          text: "In den neuen Reinigungsvertrag gehören die Liste der Arbeiten, der Preis und klare Regeln. Er sollte diese Fragen beantworten:",
        },
        {
          kind: "liste",
          items: [
            "Wie lange läuft er, und wie endet er?",
            "Wie melden Sie Mängel, und bis wann wird nachgebessert?",
            "Wer kommt bei Urlaub oder Krankheit?",
            "Was kostet extra?",
            "Wann bekommen Sie die Schlüssel zurück?",
          ],
        },
      ],
    },
    {
      id: "danach",
      title: "Worauf kommt es nach dem Start an?",
      blocks: [
        {
          kind: "text",
          text: "Gehen Sie in den ersten Wochen gemeinsam mit der neuen Reinigungsfirma durch die Räume. Nehmen Sie die Raumliste mit. So sprechen alle über dieselbe Arbeit. Passt etwas nicht, ändern Sie den Plan schriftlich.",
        },
      ],
    },
    {
      id: "anfrage",
      title: "So beginnt der Wechsel zu uns",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Saubermatik Reinigungsservice arbeitet im Zollernalbkreis, in Rottweil und Umgebung. Schicken Sie uns Raumliste und Fotos. Danach bekommen Sie ein schriftliches Angebot. Es ist kostenlos und unverbindlich. Schlüssel, Zeiten, Meldewege und Vertretung klären wir vor dem Start. Nennen Sie uns am besten gleich das Ende Ihres Vertrags.",
        },
        {
          kind: "links",
          items: [
            { href: "/qualitaetsmanagement", title: "So arbeiten wir", line: "Plan, Kontrolle und klare Meldewege." },
            { href: "/zielgruppen/praxen-gesundheitswesen", title: "Für Praxen", line: "Reinigung nach Ihrem Hygieneplan." },
          ],
        },
      ],
    },
    {
      id: "quellen",
      title: "Woher wir das wissen",
      blocks: [
        {
          kind: "quellen",
          stand: "Januar 2027",
          items: [
            {
              href: "https://www.roedl.com/insights/reinigungsvertrag-herausforderungen/",
              title: "Rödl: Beitrag zum Reinigungsvertrag und zum Urteil des Oberlandesgerichts Hamm, 12 U 9/23",
            },
            { href: "https://www.gesetze-im-internet.de/bgb/__648.html", title: "§ 648 Bürgerliches Gesetzbuch: Kündigung beim Werkvertrag" },
            { href: "https://www.gesetze-im-internet.de/bgb/__648a.html", title: "§ 648a Bürgerliches Gesetzbuch: Kündigung aus wichtigem Grund" },
            { href: "https://www.gesetze-im-internet.de/bgb/__314.html", title: "§ 314 Bürgerliches Gesetzbuch: Frist und Abmahnung" },
            { href: "https://www.gesetze-im-internet.de/bgb/__621.html", title: "§ 621 Bürgerliches Gesetzbuch: Fristen beim Dienstvertrag" },
            { href: "https://www.gesetze-im-internet.de/bgb/__309.html", title: "§ 309 Nr. 9 Bürgerliches Gesetzbuch: Laufzeit und Verlängerung" },
            { href: "https://www.gesetze-im-internet.de/bgb/__310.html", title: "§ 310 Bürgerliches Gesetzbuch: Regeln für Unternehmen" },
          ],
          zusatz: "Das ist eine Übersicht und keine Rechtsberatung.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Darf sich ein Reinigungsvertrag automatisch verlängern?",
      answer:
        "Ja. Bei Privatpersonen gibt es aber Grenzen, wenn die Firma den Vertrag vorformuliert hat. Die erste Laufzeit darf höchstens zwei Jahre sein. Danach muss man jederzeit mit höchstens einem Monat Frist kündigen können. Bei älteren Verträgen kann etwas anderes gelten. Für Unternehmen gelten diese Verbote nicht direkt. Lesen Sie die Klausel deshalb genau.",
    },
    {
      question: "Muss man die Kündigung begründen?",
      answer:
        "Bei einer Kündigung mit Frist in der Regel nicht. Kündigen Sie ohne Frist, kommt es auf den Grund an. Schreiben Sie dann genau auf, was vorgefallen ist.",
    },
    {
      question: "Was ist bei Hausverwaltungen und WEG anders?",
      answer:
        "Klären Sie früh, ob die Eigentümer dem Wechsel zustimmen müssen. Sagen Sie auch den Bewohnern Bescheid. Auf einen Aushang gehört, wer ab wann reinigt und wie man etwas meldet.",
    },
    {
      question: "Ist zum Start eine Grundreinigung nötig?",
      answer:
        "Nur, wenn alter Schmutz festsitzt, den die normale Reinigung nicht löst. Das sieht man oft schon auf Fotos. Die [Grundreinigung](/leistungen/grundreinigung) sollte dann als eigener Posten im Angebot stehen.",
    },
  ],
  related: {
    title: "Weiterlesen",
    items: [
      { href: "/wissen/reinigungsangebote-vergleichen", title: "Ratgeber: Angebote vergleichen", line: "Leistungsverzeichnis, Zeit und Preis richtig lesen." },
      { href: "/zielgruppen/buero-gewerbe", title: "Für Büro und Gewerbe", line: "Reinigung früh morgens oder nach Feierabend." },
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Ein eigenes Angebot für jedes Haus." },
    ],
  },
  cta: {
    title: "Wann soll die neue Reinigung beginnen?",
    text: "Schreiben Sie uns den Starttag und was gereinigt werden soll. Das Angebot ist kostenlos und unverbindlich.",
    photo: "glasfassade",
  },
  updatedAt: "2027-01-02",
};
