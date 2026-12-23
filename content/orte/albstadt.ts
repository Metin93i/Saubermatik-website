import type { CityContent } from "@/content/types";
import { RAEUMREGELN, REGELN_STAND, REGEL_ZUSATZ, regelAngaben } from "./raeumregeln";

export const albstadt: CityContent = {
  slug: "albstadt",
  path: "/standorte/albstadt",
  line: "Neun Stadtteile, gleich nebenan.",
  meta: {
    title: "Gebäudereinigung Albstadt für Firmen und WEG",
    description:
      "Gebäudereinigung in allen neun Stadtteilen von Albstadt: Büro, Praxis, Treppenhaus, Glas und Winterdienst. Der Betrieb sitzt nebenan in Meßstetten.",
  },
  crumb: "Albstadt",
  h1: "Gebäudereinigung in Albstadt",
  lead:
    "Saubermatik reinigt in allen neun Stadtteilen von Albstadt: Büros, Praxen, Treppenhäuser, Fenster und Raffstores. Auf Wunsch kümmern wir uns auch um Mülltonnen, Hecken und Winterdienst.",
  bild: { karte: "albstadt" },
  facts: [
    { term: "Wo", text: "In allen neun Stadtteilen" },
    { term: "Regelmäßig", text: "Büro, Praxis, Treppenhaus und Außenanlage" },
    { term: "Einzeln", text: "Glas, Raffstore, Fassade und Grundreinigung" },
    { term: "Betrieb", text: "Inhabergeführt, nebenan in Meßstetten" },
  ],
  sections: [
    {
      id: "leistungen",
      title: "Was wir in Albstadt übernehmen",
      blocks: [
        {
          kind: "links",
          items: [
            { href: "/leistungen/unterhaltsreinigung", title: "Büro, Praxis und Gewerbe", line: "Regelmäßige Reinigung nach einem festen Plan." },
            { href: "/leistungen/treppenhausreinigung", title: "Treppenhaus", line: "Für Hausverwaltungen, Eigentümergemeinschaften und Vermieter." },
            { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstores und Lamellen", line: "Außenliegender Sonnenschutz, Lamelle für Lamelle." },
            { href: "/leistungen/winterdienst", title: "Winterdienst", line: "Räumen und Streuen nach schriftlicher Vereinbarung." },
          ],
        },
        {
          kind: "text",
          text: "Mehr zu Büro und Praxis steht unter [Büroreinigung](/zielgruppen/buero-gewerbe) und [Praxisreinigung](/zielgruppen/praxen-gesundheitswesen). Dazu kommen [Fensterreinigung](/leistungen/fenster-glasreinigung), [Fassadenreinigung](/leistungen/fassadenreinigung), [Grundreinigung](/leistungen/grundreinigung), [Hausmeisterservice](/leistungen/hausmeisterservice), [Gartenpflege](/leistungen/gruenanlagenpflege) und [Entrümpelung](/leistungen/entruempelung).",
        },
      ],
    },
    {
      id: "stadtteile",
      title: "Neun Stadtteile, im\u00a0Tal und auf der Höhe",
      blocks: [
        {
          kind: "text",
          text: [
            "Zu Albstadt gehören Burgfelden, Ebingen, Laufen, Lautlingen, Margrethausen, Onstmettingen, Pfeffingen, Tailfingen und Truchtelfingen. Burgfelden liegt auf rund 910 Metern und ist der höchste Stadtteil.",
            "Für die Arbeit macht das einen Unterschied. Oben bleibt der Schnee oft länger liegen. An einer Durchgangsstraße im Tal setzt sich dafür schneller Staub auf Fenster und Raffstores. Deshalb sehen wir uns jedes Gebäude an, bevor wir einen Plan machen.",
          ],
        },
      ],
    },
    {
      id: "winter",
      title: "Räumen und Streuen in Albstadt: Was gilt?",
      blocks: [
        {
          kind: "angaben",
          items: regelAngaben("albstadt", [
            { term: "Tauwetter", text: "Straßenrinnen und Einläufe müssen frei sein, damit das Schmelzwasser abfließt." },
            { term: "Ausnahmen", text: "Auf manchen Fußwegen, Staffeln und Gehwegen räumt die Stadt selbst. Die Liste legt sie für jeden Winter neu fest." },
          ]),
        },
        { kind: "quellen", stand: REGELN_STAND, items: [RAEUMREGELN.albstadt.quelle], zusatz: REGEL_ZUSATZ },
        {
          kind: "hinweis",
          text: "Die Verkehrssicherungspflicht übernehmen wir nur auf Grundlage einer klaren schriftlichen Vereinbarung. Ihre Kontroll- und Überwachungspflicht als Auftraggeber bleibt bestehen.",
        },
      ],
    },
    {
      id: "gehweg",
      title: "Der Gehweg gehört das ganze Jahr dazu",
      blocks: [
        {
          kind: "text",
          text: [
            "In Albstadt müssen Anlieger den Gehweg vor ihrem Grundstück auch ohne Schnee sauber halten. Dazu gehören das Unkraut in der Fuge am Bordstein und das Laub von städtischen Bäumen.",
            "An Wohnanlagen, Mehrfamilienhäusern und Firmengebäuden übernehmen wir das. Es passt gut zum [Hausmeisterservice](/leistungen/hausmeisterservice) oder zur [Grünanlagenpflege](/leistungen/gruenanlagenpflege).",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Was kostet eine Gebäudereinigung in Albstadt?",
      answer:
        "Das hängt von Fläche, Zustand und Turnus ab. Wir sehen uns das Gebäude kostenlos an. Danach bekommen Sie ein schriftliches Angebot mit einem klaren Preis.",
    },
    {
      question: "Kommen Sie auch nach Burgfelden, Margrethausen oder Onstmettingen?",
      answer: "Ja. Wir arbeiten in allen neun Stadtteilen von Albstadt.",
    },
    {
      question: "Ich vermiete in Albstadt. Muss ich selbst räumen und streuen?",
      answer:
        "Nicht unbedingt. Sie können die Aufgabe auf die Mieter übertragen oder einen Dienstleister beauftragen. Kontrollieren müssen Sie trotzdem. Räumen Mieter nicht sorgfältig, haftet laut Stadt der Vermieter.",
    },
    {
      question: "Wo gibt es in Albstadt Streusplitt?",
      answer: "Die Stadt gibt auf ihren Betriebshöfen kostenlos Streusplitt ab. Gedacht ist das für haushaltsübliche Mengen.",
    },
  ],
  related: {
    items: [
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Treppenhaus, Außenanlagen und Winterdienst von einem Betrieb." },
      { href: "/zielgruppen/buero-gewerbe", title: "Für Büro und Gewerbe", line: "Regelmäßige Reinigung in Randzeiten." },
      { href: "/wissen/raeum-und-streupflicht", title: "Ratgeber: Räum- und Streupflicht", line: "Zeiten und Regeln in den Städten der Region." },
    ],
  },
  cta: { title: "Wo in Albstadt steht Ihr Gebäude?", text: "Schreiben Sie uns den Stadtteil und was zu tun ist. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
