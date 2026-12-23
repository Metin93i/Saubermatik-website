import type { GuideContent } from "@/content/types";

export const unterhaltOderGrund: GuideContent = {
  slug: "unterhaltsreinigung-oder-grundreinigung",
  path: "/wissen/unterhaltsreinigung-oder-grundreinigung",
  line: "Der Unterschied und wann Sie was brauchen.",
  meta: {
    title: "Unterhaltsreinigung oder Grundreinigung?",
    description:
      "Unterhaltsreinigung hält den Zustand, Grundreinigung stellt ihn wieder her. Der Unterschied in einer Tabelle, mit Bauschlussreinigung und klaren Anzeichen.",
  },
  crumb: "Unterhalts- oder Grundreinigung",
  h1: "Unterhaltsreinigung oder Grundreinigung?",
  lead:
    "Die Unterhaltsreinigung hält Räume sauber. Sie kommt regelmäßig, zum Beispiel jeden Tag oder jede Woche. Die Grundreinigung stellt einen guten Zustand wieder her. Sie löst alten Schmutz und ist nur selten nötig, etwa vor einem Einzug oder wenn der Boden stumpf bleibt. Meist braucht ein Gebäude beides, eins nach dem anderen.",
  bild: { scene: "objekt-grund" },
  sections: [
    {
      id: "vergleich",
      title: "Drei Reinigungsarten im Vergleich",
      layout: "breit",
      blocks: [
        {
          kind: "tabelle",
          caption: "Unterhaltsreinigung, Grundreinigung und Bauschlussreinigung im Vergleich",
          head: ["Punkt", "Unterhaltsreinigung", "Grundreinigung", "Bauschlussreinigung"],
          rows: [
            ["Ziel", "Den Zustand halten", "Den Zustand wiederherstellen", "Räume nach dem Bauen bezugsfertig machen"],
            ["Wie oft", "Regelmäßig nach Plan", "In großen Abständen oder bei Bedarf", "Einmal, nach Neubau, Umbau oder Renovierung"],
            ["Typische Arbeit", "Wischen, saugen, Sanitärräume, Papierkörbe", "Festen Schmutz und alte Pflegefilme lösen", "Mörtel, Gips, Farbe, Folien und Etiketten entfernen"],
            ["Räume", "Eingerichtet und in Betrieb", "Möglichst leer", "Leer, vor dem Einzug"],
          ],
        },
      ],
    },
    {
      id: "anzeichen",
      title: "Woran merken Sie, dass eine Grundreinigung nötig ist?",
      blocks: [
        {
          kind: "liste",
          items: [
            "Der Boden sieht nach dem Wischen noch grau oder stumpf aus.",
            "Laufwege heben sich dunkel ab.",
            "In Ecken, Fugen und an Rändern sitzt Schmutz, der nicht mehr weggeht.",
            "Kalk in den Sanitärräumen löst sich mit dem üblichen Mittel nicht mehr.",
            "Der Raum bekommt einen neuen Nutzer.",
          ],
        },
        {
          kind: "text",
          text: "Trifft nur ein Punkt zu, reicht vielleicht schon ein besserer Reinigungsplan. Bei mehreren Punkten lohnt sich die Grundreinigung.",
        },
      ],
    },
    {
      id: "reihenfolge",
      title: "Die richtige Reihenfolge",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Grundreinigung", text: "Alter Schmutz und alte Pflegefilme kommen herunter. Der Boden ist danach wieder offen und sauber." },
            { title: "Einpflege", text: "Manche Böden bekommen eine neue Schutzschicht. Sie muss trocknen, bevor jemand darüberläuft." },
            { title: "Unterhaltsreinigung", text: "Ab jetzt geht es nach Plan weiter. So bleibt der Boden lange in gutem Zustand." },
            { title: "Prüfen", text: "Sehen Sie sich den Boden ab und zu genau an. Wird er wieder stumpf, ist die nächste Grundreinigung fällig." },
          ],
        },
      ],
    },
    {
      id: "begriffe",
      title: "Vorsicht bei den Begriffen",
      blocks: [
        {
          kind: "text",
          text: [
            "Nicht jede Firma meint mit demselben Wort dieselbe Arbeit. Ein Beispiel ist die Reinigung nach dem Bauen. Sie heißt Bauschlussreinigung, Baufeinreinigung oder Erstreinigung. Die RAL-Gütegemeinschaft meint mit allen drei Wörtern dasselbe.",
            "Achten Sie deshalb nicht auf den Namen. Lassen Sie sich aufschreiben, welche Arbeiten enthalten sind. Mehr dazu steht im Ratgeber [Reinigungsangebote vergleichen](/wissen/reinigungsangebote-vergleichen).",
          ],
        },
      ],
    },
    {
      id: "leistungen",
      title: "Beides bekommen Sie bei uns",
      blocks: [
        {
          kind: "links",
          items: [
            { href: "/leistungen/unterhaltsreinigung", title: "Unterhaltsreinigung", line: "Plan, Tuchfarben und Ablauf der regelmäßigen Reinigung." },
            { href: "/leistungen/grundreinigung", title: "Grund- und Bauschlussreinigung", line: "Nach Bau, Umbau oder Auszug." },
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
          stand: "Dezember 2026",
          items: [
            {
              href: "https://www.gggr.de/dateien/pdfs/vergabehandbuch/03_verwaltungs_und_buerogebaeudereinigung.pdf",
              title: "RAL-Gütegemeinschaft Gebäudereinigung: Vergabehandbuch, Büroreinigung (PDF)",
            },
            {
              href: "https://www.gggr.de/dateien/pdfs/vergabehandbuch/06_baureinigung.pdf",
              title: "RAL-Gütegemeinschaft Gebäudereinigung: Vergabehandbuch, Baureinigung (PDF)",
            },
            {
              href: "https://www.umweltbundesamt.de/system/files/medien/479/publikationen/leitfaden_zur_nachhaltigen_oeffentlichen_beschaffung_von_reinigungsdienstleistungen.pdf",
              title: "Umweltbundesamt: Leitfaden zu Reinigungsdienstleistungen (PDF)",
            },
            {
              href: "https://gebaeudedienstleister-duesseldorf.de/wp-content/uploads/2022/04/Richtlinien_2019.pdf",
              title: "Richtlinien des Gebäudereiniger-Handwerks, 2019 (PDF)",
            },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Wie oft braucht man eine Grundreinigung?",
      answer:
        "Das Umweltbundesamt nennt als Beispiel einmal oder zweimal im Jahr oder beim Wechsel des Nutzers. Wie oft es wirklich nötig ist, hängt von Boden, Nutzung und laufender Pflege ab.",
    },
    {
      question: "Gehört die Fensterreinigung zur Unterhaltsreinigung?",
      answer: "Das ist verschieden. Das Umweltbundesamt zählt regelmäßige Glasreinigung dazu, viele Angebote führen sie getrennt auf. Klären Sie es vor dem Auftrag.",
    },
    {
      question: "Kann man bei laufendem Betrieb grundreinigen?",
      answer: "Nur Raum für Raum. Die Möbel müssen heraus und der Boden muss trocknen. Gut passen Betriebsurlaub, Ferien oder ein Samstag.",
    },
    {
      question: "Was kostet mehr?",
      answer:
        "Eine Grundreinigung kostet je Termin mehr, weil sie mehr Zeit braucht. Auf das Jahr gesehen ist die Unterhaltsreinigung meist der größere Posten, weil sie so oft stattfindet.",
    },
  ],
  related: {
    title: "Weiterlesen",
    items: [
      { href: "/wissen/reinigungsangebote-vergleichen", title: "Ratgeber: Angebote vergleichen", line: "Worauf Sie außer dem Preis achten sollten." },
      { href: "/zielgruppen/buero-gewerbe", title: "Für Büro und Gewerbe", line: "Regelmäßige Reinigung in Randzeiten." },
      { href: "/qualitaetsmanagement", title: "So arbeiten wir", line: "Plan, Kontrolle und klare Meldewege." },
    ],
  },
  cta: { title: "Nicht sicher, was Sie brauchen?", text: "Wir sehen uns die Räume an und sagen es Ihnen. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
