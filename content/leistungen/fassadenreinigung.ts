import type { ServiceContent } from "@/content/types";

export const fassade: ServiceContent = {
  slug: "fassadenreinigung",
  path: "/leistungen/fassadenreinigung",
  serviceType: "Fassadenreinigung",
  wo: "Wo reinigen wir Fassaden?",
  meta: {
    title: "Fassadenreinigung im Zollernalbkreis",
    description:
      "Fassadenreinigung für Glas, Metall, Klinker und Putz: erst ansehen, dann an kleiner Stelle testen, dann schonend reinigen. Besichtigung und Angebot kostenlos.",
  },
  crumb: "Fassadenreinigung",
  h1: "Fassadenreinigung",
  lead:
    "Saubermatik Reinigungsservice reinigt Fassaden aus Glas, Metall, Klinker und Putz im Zollernalbkreis, in Rottweil und Umgebung. Das Material bestimmt das Verfahren. Bevor wir anfangen, testen wir an einer kleinen Stelle.",
  bild: { modell: "fassade" },
  facts: [
    { term: "Schmutz", text: "Staub, Ruß, Algen und Moos" },
    { term: "Vorgehen", text: "Ansehen, testen, dann reinigen" },
    { term: "Höhenarbeit", text: "Geschult nach DGUV 112-198/199" },
    { term: "Gebiet", text: "Zollernalbkreis, Rottweil und Umgebung, größere Aufträge auch weiter weg" },
  ],
  fotos: ["glasfassade", "glasStange", "fensterfront"],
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
            { title: "Ansehen", text: "Wir prüfen Material, Schäden, Höhe und Zugang. Danach bekommen Sie ein schriftliches Angebot." },
            { title: "Testen", text: "An einer kleinen Stelle sehen Sie vorher, was möglich ist." },
            { title: "Schützen", text: "Pflanzen und Fenster decken wir ab. Wege unter der Fläche sperren wir, wenn es nötig ist." },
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
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Der Preis einer Fassadenreinigung hängt vor allem vom Material und vom Zugang ab. Wir nennen ihn nach der Besichtigung.",
        },
        {
          kind: "tabelle",
          caption: "Was den Preis der Fassadenreinigung bestimmt",
          head: ["Punkt", "Warum er zählt"],
          rows: [
            ["Fläche und Höhe", "Hohe Flächen brauchen mehr Vorbereitung."],
            ["Material", "Empfindliche Flächen brauchen mehr Zeit."],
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
      answer:
        "Nur dort, wo das Material es verträgt. Putz und andere empfindliche Flächen reinigen wir mit wenig Druck. Das Verfahren legen wir fest, wenn wir das Material gesehen und getestet haben.",
    },
    {
      question: "Reinigen Sie auch Fenster und Raffstores mit?",
      answer:
        "Ja. [Fenster](/leistungen/fenster-glasreinigung) und [Raffstores](/leistungen/raffstore-lamellenreinigung) lassen sich gut im selben Zug reinigen.",
    },
    {
      question: "Wie bekommt man Algen vom Putz, ohne ihn zu beschädigen?",
      answer:
        "Mit wenig Druck und einem Mittel, das zum Putz passt. Hochdruck kann den Putz beschädigen. Wir testen deshalb zuerst an einer kleinen Stelle.",
    },
    {
      question: "Muss der Betrieb dafür schließen?",
      answer: "In der Regel nicht. Wir teilen die Fassade in Abschnitte und stimmen Eingänge und Parkplätze vorher mit Ihnen ab.",
    },
    {
      question: "Kommen Sie auch nach Stuttgart oder an den Bodensee?",
      answer: "Ja, für größere Aufträge, zum Beispiel in Überlingen, Reutlingen oder Stuttgart. Unser festes Gebiet ist der Zollernalbkreis mit Rottweil und Umgebung.",
    },
  ],
  related: {
    items: [
      { href: "/leistungen/fenster-glasreinigung", title: "Fenster- und Glasreinigung", line: "Oft der wichtigste Teil der Fassade." },
      { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstore- und Lamellenreinigung", line: "Der Sonnenschutz prägt das Bild von außen." },
      { href: "/leistungen/gruenanlagenpflege", title: "Grünanlagenpflege", line: "Damit auch der Bereich davor gepflegt ist." },
    ],
  },
  cta: { title: "Sollen wir uns Ihre Fassade ansehen?", text: "Besichtigung und Angebot sind kostenlos und unverbindlich.", photo: "raffstoreEinsatz" },
  updatedAt: "2027-01-02",
};
