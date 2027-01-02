import type { ServiceContent } from "@/content/types";

export const hausmeister: ServiceContent = {
  slug: "hausmeisterservice",
  path: "/leistungen/hausmeisterservice",
  serviceType: "Hausmeisterservice",
  wo: "Wo übernehmen wir den Hausmeisterservice?",
  meta: {
    title: "Hausmeisterservice im Zollernalbkreis",
    description:
      "Hausmeisterservice für Wohnanlagen und Gewerbe: Kontrollgänge, Mülltonnen, kleine Arbeiten und Meldung von Schäden. Mit festem Plan. Angebot kostenlos.",
  },
  crumb: "Hausmeisterservice",
  h1: "Hausmeisterservice",
  lead:
    "Saubermatik Reinigungsservice übernimmt den Hausmeisterservice im Zollernalbkreis, in Rottweil und Umgebung. Wir machen Kontrollgänge, stellen Mülltonnen bereit, erledigen einfache kleine Arbeiten und melden Schäden.",
  bild: { modell: "hausmeister" },
  facts: [
    { term: "Für wen", text: "Hausverwaltungen, WEG, Vermieter und Gewerbe" },
    { term: "Grundlage", text: "Schriftlicher Plan je Objekt" },
    { term: "Gebiet", text: "Zollernalbkreis, Rottweil und Umgebung" },
    { term: "Angebot", text: "Kostenlos und unverbindlich" },
  ],
  fotos: ["gruenpflege", "rasenpflege"],
  sections: [
    {
      id: "aufgaben",
      title: "Was macht ein Hausmeisterservice?",
      blocks: [
        {
          kind: "tabelle",
          caption: "Aufgaben im Hausmeisterservice",
          head: ["Aufgabe", "Was wir tun"],
          rows: [
            ["Kontrollgang", "Wir gehen nach einer Liste durch das Objekt und achten auf Schäden, Schmutz und Stolperstellen."],
            ["Mülltonnen", "Wir stellen die Tonnen zum Abfuhrtermin hinaus und nach der Leerung wieder zurück. Im Müllraum sehen wir nach dem Rechten."],
            ["Gehweg", "Auf Wunsch entfernen wir Schmutz, Unkraut und Laub. Schnee und Eis gehören zum Winterdienst."],
            ["Kleine Arbeiten", "Zum Beispiel lose Türgriffe festziehen oder ein Schild befestigen."],
            ["Beleuchtung", "Wir achten auf ausgefallene Lampen und melden sie."],
            ["Zählerstände", "Wir lesen sie ab, wo es vereinbart ist."],
            ["Schlüssel und Zugang", "Wir öffnen Handwerkern und Lieferanten nach Absprache."],
            ["Nach einem Sturm", "Wir prüfen Dachrinnen und Zäune vom Boden aus und melden, was auffällt."],
          ],
        },
      ],
    },
    {
      id: "grenzen",
      title: "Was machen wir selbst und was nicht?",
      blocks: [
        {
          kind: "text",
          text: "Ein guter Hausmeisterservice kennt seine Grenzen. Deshalb schreiben wir sie auf.",
        },
        {
          kind: "umfang",
          ja: {
            title: "Das machen wir",
            items: [
              "Einfache Tätigkeiten ohne Eingriff in Elektro-, Sanitär-, Brandschutz- und Sicherheitstechnik",
              "Schäden erkennen und melden",
              "Fachbetriebe koordinieren, wenn Sie es freigeben",
            ],
          },
          nein: {
            title: "Das machen Fachbetriebe",
            items: [
              "Arbeiten an Strom, Wasser, Heizung und Brandschutz",
              "Prüfung der Sicherheitsbeleuchtung",
              "Prüfung von Spielplätzen und Aufzügen",
            ],
          },
        },
        {
          kind: "hinweis",
          text: "Leuchtmittel wechseln wir nur, wenn eine Elektrofachkraft diese Tätigkeit festgelegt hat. Die Prüfung der Sicherheitsbeleuchtung übernimmt ein Elektrofachbetrieb.",
        },
      ],
    },
    {
      id: "ablauf",
      title: "So starten wir an Ihrem Objekt",
      blocks: [
        {
          kind: "text",
          text: [
            "Sie schicken uns eine Liste der Aufgaben und ein paar Fotos. Das Angebot ist kostenlos. Aufgaben, Abstände, Meldewege und Vertretung halten wir schriftlich fest. Zum Start übernehmen wir Schlüssel und Kontakte. Die Bewohner erfahren, an wen sie sich wenden.",
            "Danach arbeiten wir nach Plan und melden, was auffällt. Auf Wunsch bekommen Sie Protokolle als PDF. Mehr dazu lesen Sie unter [So arbeiten wir](/qualitaetsmanagement).",
          ],
        },
      ],
    },
    {
      id: "melden",
      title: "So kommt eine Meldung zu uns",
      blocks: [
        {
          kind: "text",
          text: [
            "Ein voller Container, ein Ölfleck, eine klemmende Tür: Wer so etwas bemerkt, ruft meist die Verwaltung an. Die Verwaltung ruft dann uns an. Das kostet alle Beteiligten Zeit.",
            "Mit dem QR-Code im Haus geht es direkt. Scannen, kurz beschreiben, absenden. Ohne App und ohne Anmeldung. Sie sehen im [Kundenportal SecureOps](/secureops), was offen und was erledigt ist.",
          ],
        },
      ],
    },
    {
      id: "kosten",
      title: "Was kostet ein Hausmeisterservice?",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Der Preis für den Hausmeisterservice hängt davon ab, was wir übernehmen und wie oft wir kommen. Zum Vergleich: Mieter in Deutschland zahlten 2024 für den Hauswart im Schnitt 0,21 Euro im Monat je Quadratmeter Wohnfläche. Das ist ein Durchschnitt und nicht unser Preis.",
        },
        {
          kind: "tabelle",
          caption: "Was den Preis des Hausmeisterservice bestimmt",
          head: ["Punkt", "Warum er zählt"],
          rows: [
            ["Aufgaben", "Nur Mülltonnen bereitstellen macht wenig Arbeit. Kontrollgänge und kleine Arbeiten brauchen mehr Zeit."],
            ["Abstand der Besuche", "Jede Woche, alle zwei Wochen oder einmal im Monat."],
            ["Größe der Anlage", "Mehrere Häuser und lange Wege brauchen mehr Zeit."],
            ["Kombination", "Treppenhaus und Grünpflege lassen sich mit einer Anfahrt verbinden."],
          ],
        },
        {
          kind: "hinweis",
          text: "Ob die Kosten umlagefähig sind, richtet sich nach Mietvertrag und § 2 BetrKV.",
        },
        {
          kind: "quellen",
          stand: "Januar 2027",
          items: [{ href: "https://mieterbund.de/app/uploads/2025/12/20251218-3.pdf", title: "Deutscher Mieterbund: Betriebskostenspiegel für 2024 (PDF)" }],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Was ist der Unterschied zwischen Hausmeisterservice und Reinigung?",
      answer:
        "Die Reinigung macht sauber. Der Hausmeisterservice sieht nach dem Objekt: Rundgang, Mülltonnen, kleine Arbeiten und Meldung von Schäden. Beides lässt sich verbinden.",
    },
    {
      question: "Wie schnell kommen Sie bei einer Störung?",
      answer:
        "Reaktionszeiten und Meldewege vereinbaren wir je Objekt schriftlich. Einen Notdienst rund um die Uhr bieten wir nicht an.",
    },
    {
      question: "Können wir mit wenigen Aufgaben anfangen?",
      answer: "Ja. Ein Plan kann klein beginnen, zum Beispiel mit Mülltonnen und einem Kontrollgang im Monat. Mehr kann später dazukommen.",
    },
    {
      question: "Übernehmen Sie auch den Winterdienst?",
      answer: "Ja, nach schriftlicher Vereinbarung. Alles Wichtige steht auf der Seite [Winterdienst](/leistungen/winterdienst).",
    },
  ],
  related: {
    items: [
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Alle Leistungen rund um das Haus von einem Betrieb." },
      { href: "/leistungen/gruenanlagenpflege", title: "Grünanlagenpflege", line: "Rasen, Hecken, Beete und Laub." },
      { href: "/leistungen/treppenhausreinigung", title: "Treppenhausreinigung", line: "Der Eingang prägt den ersten Eindruck." },
    ],
  },
  cta: { title: "Worum sollen wir uns kümmern?", text: "Nennen Sie uns Haus und Aufgaben. Wir schlagen einen Plan vor. Kostenlos und unverbindlich.", photo: "glasfassade" },
  updatedAt: "2027-01-02",
};
