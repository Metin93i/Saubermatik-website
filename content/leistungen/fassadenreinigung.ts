import type { ServiceContent } from "@/content/types";

export const fassade: ServiceContent = {
  slug: "fassadenreinigung",
  path: "/leistungen/fassadenreinigung",
  serviceType: "Fassadenreinigung",
  meta: {
    title: "Fassadenreinigung im Zollernalbkreis",
    description:
      "Fassadenreinigung für Glas, Metall, Klinker und Putz: erst ansehen, dann an kleiner Stelle testen, dann schonend reinigen. Besichtigung und Angebot kostenlos.",
  },
  crumb: "Fassadenreinigung",
  h1: "Fassadenreinigung",
  lead:
    "Staub, Ruß, Algen und Moos lassen eine Fassade alt aussehen. Wir reinigen Flächen aus Glas, Metall, Klinker und Putz an Firmengebäuden und Wohnanlagen. Das Material bestimmt das Verfahren. Deshalb sehen wir uns die Fassade zuerst an und testen an einer kleinen Stelle. Danach bekommen Sie ein schriftliches Angebot.",
  bild: { photo: "glasfassade", position: "50% 92%" },
  facts: [
    { term: "Flächen", text: "Glas, Metall, Klinker und Putz" },
    { term: "Vorgehen", text: "Ansehen, testen, dann reinigen" },
    { term: "Höhenarbeit", text: "Geschult nach DGUV 112-198/199" },
    { term: "Gebiet", text: "Zollernalbkreis, Projekte auch weiter weg" },
  ],
  sections: [
    {
      id: "material",
      title: "Jedes Material braucht sein Verfahren",
      blocks: [
        {
          kind: "tabelle",
          caption: "Fassadenmaterialien und worauf es bei der Reinigung ankommt",
          head: ["Material", "Worauf es ankommt"],
          rows: [
            ["Glas", "Teleskopstange, weiche Bürste und entmineralisiertes Wasser. Mehr dazu unter [Glasreinigung](/leistungen/fenster-glasreinigung)."],
            ["Metall und Fassadenplatten", "Weiche Bürsten und milde Mittel. Scheuern hinterlässt Kratzer."],
            ["Klinker und Naturstein", "Vorher testen. Saure Mittel können Stein und Fugen angreifen."],
            ["Putz", "Wenig Druck. Ein harter Strahl kann den Putz beschädigen und Wasser in die Wand drücken."],
          ],
        },
      ],
    },
    {
      id: "ablauf",
      title: "So gehen wir vor",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Ansehen", text: "Wir prüfen Material, Schäden, Höhe und Zugang." },
            { title: "Testen", text: "An einer kleinen Stelle sehen Sie vorher, was möglich ist." },
            { title: "Schützen", text: "Pflanzen, Fenster und Wege unter der Fläche decken wir ab oder sperren sie." },
            { title: "Reinigen", text: "Wir arbeiten in Bahnen von oben nach unten und spülen nach." },
          ],
        },
      ],
    },
    {
      id: "hoehe",
      title: "Wie kommen wir an die Fläche?",
      blocks: [
        {
          kind: "text",
          text: [
            "Viele Flächen erreichen wir mit der Teleskopstange vom Boden aus. Wo das nicht reicht, klären wir bei der Besichtigung, was nötig ist. Das steht dann im Angebot.",
            "Arbeiten in der Höhe führen wir mit persönlicher Schutzausrüstung gegen Absturz aus. Dafür sind wir geschult nach DGUV 112-198 und DGUV 112-199.",
          ],
        },
      ],
    },
    {
      id: "wie-oft",
      title: "Wie oft sollte man eine Fassade reinigen?",
      blocks: [
        {
          kind: "text",
          text: [
            "Glas und Metall brauchen meist mehr Pflege als Stein. Für viele Gebäude ist einmal im Jahr ein guter Anfang. An Straßen und auf der Wetterseite kann es öfter sein.",
            "Algen kommen gern zurück, wo es schattig und feucht ist. Dort hilft es, Büsche zurückzuschneiden und Dachrinnen frei zu halten.",
          ],
        },
      ],
    },
    {
      id: "kosten",
      title: "Was kostet eine Fassadenreinigung?",
      blocks: [
        {
          kind: "text",
          text: "Einen Preis nennen wir nach der Besichtigung. Diese Punkte zählen:",
        },
        {
          kind: "tabelle",
          caption: "Was den Preis der Fassadenreinigung bestimmt",
          head: ["Punkt", "Warum er zählt"],
          rows: [
            ["Fläche und Höhe", "Hohe Flächen brauchen mehr Vorbereitung."],
            ["Material", "Empfindliche Flächen gehen nur langsam."],
            ["Verschmutzung", "Staub ist schnell weg. Algen und alte Ränder brauchen mehrere Durchgänge."],
            ["Zugang", "Parkplätze, Beete und Gehwege vor der Fassade müssen frei oder gesichert sein."],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Arbeiten Sie mit Hochdruck?",
      answer: "Nicht jede Fassade verträgt Hochdruck. Das Verfahren legen wir erst fest, wenn wir das Material gesehen und getestet haben.",
    },
    {
      question: "Reinigen Sie auch Fenster und Raffstores mit?",
      answer:
        "Ja. [Fenster](/leistungen/fenster-glasreinigung) und [Raffstores](/leistungen/raffstore-lamellenreinigung) lassen sich gut im selben Zug reinigen.",
    },
    {
      question: "Muss der Betrieb dafür schließen?",
      answer: "In der Regel nicht. Wir teilen die Fassade in Abschnitte und stimmen Eingänge und Parkplätze vorher mit Ihnen ab.",
    },
    {
      question: "Kommen Sie auch nach Stuttgart oder an den Bodensee?",
      answer: "Ja, für einzelne Aufträge. Unser festes Gebiet ist der Zollernalbkreis mit der Nachbarschaft.",
    },
  ],
  related: {
    items: [
      { href: "/leistungen/fenster-glasreinigung", title: "Fenster- und Glasreinigung", line: "Oft der wichtigste Teil der Fassade." },
      { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstore- und Lamellenreinigung", line: "Der Sonnenschutz prägt das Bild von außen." },
      { href: "/leistungen/gruenanlagenpflege", title: "Grünanlagenpflege", line: "Damit auch der Bereich davor gepflegt ist." },
    ],
  },
  cta: { title: "Sollen wir an einer Stelle testen?", text: "Wir sehen uns die Fassade an. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
