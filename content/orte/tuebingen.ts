import type { CityContent } from "@/content/types";
import { RAEUMREGELN, REGELN_STAND, REGEL_ZUSATZ, regelAngaben } from "./raeumregeln";

export const tuebingen: CityContent = {
  slug: "tuebingen",
  path: "/standorte/tuebingen",
  line: "Kernstadt und acht Stadtteile, auch regelmäßig.",
  meta: {
    title: "Gebäudereinigung Tübingen: Büro, Praxis, WEG",
    description:
      "Gebäudereinigung in Tübingen und acht Stadtteilen: Büro, Praxis, Treppenhaus, Glas und Raffstore, auch regelmäßig. Inhabergeführt, Angebot kostenlos.",
  },
  crumb: "Tübingen",
  h1: "Gebäudereinigung in Tübingen",
  lead:
    "In Tübingen reinigen wir Büros, Praxen, Kanzleien und Treppenhäuser, auch regelmäßig jede Woche. Dazu kommen Fenster, Raffstores und Grundreinigung. Wir arbeiten in der Kernstadt und in allen acht Stadtteilen. Unser Betrieb sitzt in Meßstetten auf der Schwäbischen Alb. Ihr Ansprechpartner ist der Inhaber persönlich.",
  bild: { karte: "tuebingen" },
  facts: [
    { term: "Wo", text: "Kernstadt und acht Stadtteile" },
    { term: "Regelmäßig", text: "Büro, Praxis, Kanzlei und Treppenhaus" },
    { term: "Einzeln", text: "Glas, Raffstore, Fassade und Grundreinigung" },
    { term: "Angebot", text: "Kostenlos und unverbindlich" },
  ],
  sections: [
    {
      id: "gehweg",
      title: "Der Gehweg muss jede Woche gereinigt werden",
      blocks: [
        {
          kind: "text",
          text: [
            "In Tübingen müssen Anlieger Schmutz, Unrat und Laub vom Gehweg entfernen. Das gilt nach Bedarf, mindestens aber einmal pro Woche. So steht es in der Satzung der Stadt.",
            "In vielen Mietshäusern bleibt diese Aufgabe liegen. Wir übernehmen sie zusammen mit dem Treppenhaus. Dann ist der Weg vom Gehweg bis zur Wohnungstür an einem Termin sauber.",
          ],
        },
        {
          kind: "links",
          items: [
            { href: "/leistungen/treppenhausreinigung", title: "Treppenhausreinigung", line: "Auch als Ersatz für die Kehrwoche." },
            { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Innen, außen und im Winter von einem Betrieb." },
          ],
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [{ href: "https://www.tuebingen.de/verwaltung/uploads/streupflichtsatzung.pdf", title: "Stadt Tübingen: Streupflichtsatzung" }],
        },
      ],
    },
    {
      id: "winter",
      title: "Räumen und Streuen in Tübingen: Was gilt?",
      blocks: [
        { kind: "angaben", items: regelAngaben("tuebingen") },
        { kind: "quellen", stand: REGELN_STAND, items: [RAEUMREGELN.tuebingen.quelle], zusatz: REGEL_ZUSATZ },
        {
          kind: "hinweis",
          text: "Die Verkehrssicherungspflicht übernehmen wir nur auf Grundlage einer klaren schriftlichen Vereinbarung. Ihre Kontroll- und Überwachungspflicht als Auftraggeber bleibt bestehen.",
        },
      ],
    },
    {
      id: "innenstadt",
      title: "Reinigung in der Altstadt und in den Stadtteilen",
      blocks: [
        {
          kind: "text",
          text: "In der Altstadt sind die Gassen eng und Parkplätze knapp. Sagen Sie uns bei der Besichtigung, wo wir halten können und wo es einen Wasseranschluss gibt. Dann klappt auch die Glasreinigung ohne Umwege.",
        },
        {
          kind: "links",
          items: [
            { href: "/zielgruppen/buero-gewerbe", title: "Büros und Kanzleien", line: "Regelmäßig, in der Regel vor oder nach der Arbeitszeit." },
            { href: "/zielgruppen/praxen-gesundheitswesen", title: "Praxen", line: "Reinigung nach Ihrem Hygieneplan." },
            { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstores und Lamellen", line: "Am Bürogebäude und am Privathaus." },
          ],
        },
      ],
    },
    {
      id: "tonnen",
      title: "Mülltonnen: Im Wohngebiet schon am Vorabend",
      blocks: [
        {
          kind: "text",
          text: "Im Landkreis Tübingen müssen Tonnen am Abfuhrtag bis 6 Uhr am Straßenrand stehen. In reinen Wohngebieten müssen rollbare Tonnen schon am Werktag vorher bis 20 Uhr draußen sein. Der Grund ist die Nachtruhe. Im [Hausmeisterservice](/leistungen/hausmeisterservice) planen wir das ein.",
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [
            {
              href: "https://www.abfall-kreis-tuebingen.de/services/abfuhrtermine/hinweise-zur-bereitstellung-ihrer-abfaelle/",
              title: "Abfallwirtschaft Landkreis Tübingen: Bereitstellung der Abfälle",
            },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Kommen Sie nach Tübingen auch für regelmäßige Reinigung?",
      answer: "Ja. Regelmäßige Reinigung übernehmen wir auch in Tübingen, nicht nur einzelne Aufträge.",
    },
    {
      question: "In welchen Stadtteilen arbeiten Sie?",
      answer: "In der Kernstadt und in Bebenhausen, Bühl, Hagelloch, Hirschau, Kilchberg, Pfrondorf, Unterjesingen und Weilheim.",
    },
    {
      question: "Gelten samstags andere Räumzeiten als unter der Woche?",
      answer: "Ja. In Tübingen muss der Gehweg montags bis freitags bis 7 Uhr frei sein, samstags bis 8 Uhr und an Sonn- und Feiertagen bis 9 Uhr.",
    },
  ],
  related: {
    items: [
      { href: "/leistungen/unterhaltsreinigung", title: "Unterhaltsreinigung", line: "Plan, Ablauf und Kosten der regelmäßigen Reinigung." },
      { href: "/wissen/raeum-und-streupflicht", title: "Ratgeber: Räum- und Streupflicht", line: "Zeiten und Regeln in den Städten der Region." },
      { href: "/standorte/hechingen", title: "Gebäudereinigung in Hechingen", line: "Zwischen Tübingen und unserem Standort." },
    ],
  },
  cta: { title: "Was sollen wir uns in Tübingen ansehen?", text: "Schreiben Sie uns, um welche Räume es geht. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
