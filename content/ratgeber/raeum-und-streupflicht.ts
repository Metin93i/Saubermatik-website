import type { GuideContent, Quelle } from "@/content/types";
import { RAEUMREGELN, REGELN_STAND, REGEL_ZUSATZ, type Raeumregel, type RegelOrt } from "@/content/orte/raeumregeln";
import { CITY_PAGES } from "@/lib/config/cities";

const ORTE = Object.entries(RAEUMREGELN) as [RegelOrt, Raeumregel][];

/** Name der Stadt, mit Link zur Ortsseite, wenn es eine gibt. */
const stadt = (slug: RegelOrt, name: string) =>
  CITY_PAGES.some((c) => c.slug === slug) ? `[${name}](/standorte/${slug})` : name;

const RECHT: readonly Quelle[] = [
  { href: "https://www.landesrecht-bw.de/bsbw/document/jlr-StrGBW1992V17P41", title: "§ 41 Straßengesetz Baden-Württemberg" },
  { href: "https://www.service-bw.de/zufi/lebenslagen/5000299", title: "service-bw: Wer Anlieger ist" },
  { href: "https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2025/2025187.html", title: "Bundesgerichtshof, 6. August 2025, VIII ZR 250/23" },
  { href: "https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2018/2018036.html", title: "Bundesgerichtshof, 21. Februar 2018, VIII ZR 255/16" },
  {
    href: "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/VI_ZS/2024/VI_ZR_357-24.pdf?__blob=publicationFile&v=1",
    title: "Bundesgerichtshof, 1. Juli 2025, VI ZR 357/24 (PDF)",
  },
];

export const raeumpflicht: GuideContent = {
  slug: "raeum-und-streupflicht",
  path: "/wissen/raeum-und-streupflicht",
  line: "Zeiten, Breiten und Streumittel in neun Städten.",
  meta: {
    title: "Räumpflicht: Zeiten in Albstadt, Balingen und Hechingen",
    absoluteTitle: true,
    description:
      "Bis wann muss der Gehweg frei sein? Für Albstadt, Balingen, Hechingen, Meßstetten, Rottweil, Sigmaringen, Spaichingen, Tübingen und Tuttlingen.",
  },
  crumb: "Räum- und Streupflicht",
  h1: "Räum- und Streupflicht: Wer, bis wann und womit?",
  lead:
    "Bei Schnee und Eis müssen meist die Anlieger den Gehweg vor dem Haus frei machen. In den neun Städten auf dieser Seite muss er montags bis freitags bis 7 Uhr geräumt und gestreut sein. An Sonn- und Feiertagen haben Sie etwas länger Zeit. Salz ist meist nur in Ausnahmen erlaubt.",
  bild: { scene: "objekt-winter" },
  sections: [
    {
      id: "zeiten",
      title: "Bis wann muss geräumt sein?",
      layout: "breit",
      blocks: [
        {
          kind: "tabelle",
          caption: "Räumzeiten für Gehwege in der Region",
          head: ["Stadt", "Werktags", "Sonn- und Feiertage", "Pflicht endet um"],
          rows: ORTE.map(([slug, r]) => [stadt(slug, r.ort), r.werktags, r.sonntags, r.ende]),
        },
        {
          kind: "text",
          text: "Schneit es tagsüber weiter oder wird es wieder glatt, müssen Sie noch einmal räumen und streuen. Das gilt bis zu der Uhrzeit, die bei „Pflicht endet um“ steht.",
        },
        {
          kind: "text",
          text: "In Burladingen muss der Gehweg werktags ab 7 Uhr und an Sonn- und Feiertagen ab 8 Uhr frei sein. Die Quelle steht auf der Seite [Burladingen](/standorte/burladingen).",
        },
      ],
    },
    {
      id: "breite",
      title: "Wie breit und womit?",
      layout: "breit",
      blocks: [
        {
          kind: "tabelle",
          caption: "Räumbreite und Streumittel in der Region",
          head: ["Stadt", "So breit muss es frei sein", "Damit wird gestreut"],
          rows: ORTE.map(([slug, r]) => [stadt(slug, r.ort), r.breite, r.streumittel]),
        },
      ],
    },
    {
      id: "wer",
      title: "Wer muss räumen?",
      blocks: [
        {
          kind: "text",
          text: "In Baden-Württemberg sind innerorts zuerst die Städte und Gemeinden zuständig. Sie dürfen die Pflicht für Gehwege aber an die Anlieger weitergeben. Dafür braucht es eine Satzung. Dort stehen auch die genauen Regeln.",
        },
        {
          kind: "angaben",
          items: [
            { term: "Eigentümer", text: "Liegt Ihr Grundstück an der Straße, sind Sie Anlieger." },
            { term: "Mieter und Pächter", text: "Die Satzung kann auch sie verpflichten." },
            { term: "Ein Gehweg", text: "Gibt es nur auf einer Straßenseite einen Gehweg, darf die Stadt die Pflicht auf diese Seite beschränken. In Albstadt, Hechingen, Meßstetten, Spaichingen, Tübingen und Tuttlingen ist das so. In anderen Städten hilft ein Blick in die Satzung." },
            { term: "Kein Gehweg", text: "Dann ist oft ein Streifen am Rand der Fahrbahn zu räumen. In Albstadt und Rottweil ist er 1 Meter breit, in Hechingen 2 Meter." },
            { term: "Streifen dazwischen", text: "Auch wenn ein unbebauter Streifen der Stadt dazwischenliegt, können Sie Anlieger sein. Das gilt in der Regel bis 10 Meter Abstand." },
          ],
        },
      ],
    },
    {
      id: "vermieter",
      title: "Was Vermieter und Verwaltungen wissen sollten",
      blocks: [
        {
          kind: "liste",
          items: [
            "Auf dem Grundstück ist der Vermieter zuständig. Er muss den Weg vom Hauseingang bis zum Gehweg sichern.",
            "Er kann die Arbeit an Mieter oder an eine Firma übertragen. Kontrollieren muss er trotzdem.",
            "Macht die Firma auf dem Grundstück einen Fehler, haftet der Vermieter seinen Mietern dafür wie für einen eigenen. Das hat der Bundesgerichtshof 2025 entschieden.",
            "Das gilt auch, wenn ihm nur eine einzelne Wohnung im Haus gehört.",
          ],
        },
      ],
    },
    {
      id: "wann",
      title: "Muss ich schon bei einer glatten Stelle streuen?",
      blocks: [
        {
          kind: "text",
          text: "In der Regel nicht. Die Streupflicht beginnt, wenn es allgemein glatt ist. Eine einzelne glatte Stelle reicht dafür meist nicht. Es muss aber auch nicht in der ganzen Stadt glatt sein. So sieht es der Bundesgerichtshof.",
        },
      ],
    },
    {
      id: "schnee",
      title: "Wohin mit dem Schnee?",
      blocks: [
        {
          kind: "text",
          text: "Auch das regelt die Stadt. In Albstadt gilt zum Beispiel:",
        },
        {
          kind: "liste",
          items: [
            "Der Schnee gehört an den Rand des Gehwegs, nicht auf die Fahrbahn.",
            "Er darf nicht zum Nachbarn geschoben werden.",
            "Der Zugang vom Grundstück zur Fahrbahn bleibt frei, mindestens 1 Meter breit.",
            "Bei Tauwetter müssen Straßenrinnen und Einläufe offen sein.",
          ],
        },
      ],
    },
    {
      id: "checkliste",
      title: "Checkliste für Hausverwaltungen",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Satzung lesen", text: "Notieren Sie Zeiten, Breite und Streumittel für jede Stadt, in der Sie Häuser betreuen." },
            { title: "Flächen festlegen", text: "Gehweg, Eingang, Zufahrt, Müllplatz: Schreiben Sie auf, was dazugehört." },
            { title: "Schriftlich vergeben", text: "Wer räumt, bis wann und womit? Klären Sie auch, wer bei Krankheit einspringt." },
            { title: "Streugut besorgen", text: "Am besten vor dem ersten Frost. Albstadt, Balingen und Tübingen geben Splitt für den Haushalt kostenlos ab." },
            { title: "Stichproben machen", text: "Prüfen Sie ab und zu selbst und schreiben Sie es kurz auf." },
          ],
        },
      ],
    },
    {
      id: "abgeben",
      title: "Räumen abgeben: Was bleibt bei Ihnen?",
      blocks: [
        {
          kind: "text",
          text: "Eine Firma kann das Räumen und Streuen übernehmen. Halten Sie Flächen, Zeiten und Streumittel vorher schriftlich fest. Bei Saubermatik gilt dabei:",
        },
        {
          kind: "hinweis",
          text: "Die Verkehrssicherungspflicht übernehmen wir nur auf Grundlage einer klaren schriftlichen Vereinbarung. Ihre Kontroll- und Überwachungspflicht als Auftraggeber bleibt bestehen.",
        },
        {
          kind: "links",
          items: [
            { href: "/leistungen/winterdienst", title: "Winterdienst", line: "So sieht ein Winterdienstplan bei uns aus." },
            { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Treppenhaus, Hausmeisterservice und Grünpflege von einem Betrieb." },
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
          stand: REGELN_STAND,
          items: [...ORTE.map(([, r]) => r.quelle), ...RECHT],
          zusatz: REGEL_ZUSATZ,
        },
      ],
    },
  ],
  faq: [
    {
      question: "Darf ich Salz streuen?",
      answer:
        "Meist nur in Ausnahmen, zum Beispiel bei Eisregen oder auf Treppen. In Spaichingen ist Salz auf Gehwegen ganz verboten. Das Straßengesetz des Landes will, dass Salz so wenig wie möglich eingesetzt wird. Normal sind Splitt, Sand oder Granulat.",
    },
    {
      question: "Auf meiner Straßenseite gibt es keinen Gehweg. Muss ich räumen?",
      answer:
        "Das hängt von der Stadt ab. In Albstadt, Hechingen, Meßstetten, Spaichingen, Tübingen und Tuttlingen sind nur die Anlieger auf der Seite mit dem Gehweg zuständig. In anderen Städten hilft ein Blick in die Satzung. Gibt es auf keiner Seite einen Gehweg, müssen Sie meist einen Streifen am Fahrbahnrand räumen.",
    },
    {
      question: "Wer bezahlt den Winterdienst im Mietshaus?",
      answer: "Vermieter können die Kosten oft auf die Mieter umlegen. Ob das geht, richtet sich nach Mietvertrag und § 2 BetrKV.",
    },
    {
      question: "Gilt die Pflicht auch auf meinem eigenen Weg?",
      answer:
        "Ja. Auf dem Grundstück müssen Sie Wege sichern, die andere benutzen, zum Beispiel den Weg zum Hauseingang. Das ergibt sich nicht aus der Satzung der Stadt, sondern aus Ihrer Verantwortung als Eigentümer.",
    },
  ],
  related: {
    title: "Weiterlesen",
    items: [
      { href: "/standorte", title: "Einsatzgebiet", line: "Wo wir arbeiten und was wir dort übernehmen." },
      { href: "/leistungen/hausmeisterservice", title: "Hausmeisterservice", line: "Tonnen, Kontrollgänge und kleine Arbeiten am Objekt." },
      { href: "/wissen/kosten-treppenhausreinigung", title: "Ratgeber: Kosten der Treppenhausreinigung", line: "Was den Preis bestimmt." },
    ],
  },
  cta: { title: "Was sollen wir an Ihrem Haus übernehmen?", text: "Nennen Sie uns Ort und Aufgabe. Besichtigung und Angebot sind kostenlos und unverbindlich.", photo: false },
  updatedAt: "2027-01-01",
};
