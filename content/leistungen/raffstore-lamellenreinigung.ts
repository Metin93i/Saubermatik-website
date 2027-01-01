import type { ServiceContent } from "@/content/types";

export const raffstore: ServiceContent = {
  slug: "raffstore-lamellenreinigung",
  path: "/leistungen/raffstore-lamellenreinigung",
  serviceType: "Raffstorereinigung",
  wo: "Wo reinigen wir Raffstores?",
  meta: {
    title: "Raffstore und Außenjalousien reinigen lassen",
    description:
      "Raffstore-Reinigung in Balingen, Albstadt, Rottweil und Umgebung: Außenjalousien mit weichen Bürsten und Reinwasser, ohne Hochdruck.",
  },
  knopfText: "Preis für meine Raffstore anfragen",
  crumb: "Raffstore- und Lamellenreinigung",
  h1: "Raffstore reinigen lassen",
  lead:
    "Raffstores sind Außenjalousien aus Metall. Saubermatik Reinigungsservice reinigt sie im Zollernalbkreis, in Rottweil und Umgebung. Wir reinigen die Lamellen mit weichen Bürsten und reinem Wasser, ohne Hochdruck.",
  bild: { scene: "raffstore", live: true },
  facts: [
    { term: "Für wen", text: "Firmen, Hausverwaltungen und Privathäuser" },
    { term: "Gebiet", text: "Zollernalbkreis, Rottweil und Umgebung, größere Aufträge bis Stuttgart und Bodensee" },
    { term: "Wie oft", text: "Meist ein- bis zweimal im Jahr" },
    { term: "Angebot", text: "Kostenlos und unverbindlich" },
  ],
  sections: [
    {
      id: "ablauf",
      title: "So reinigen wir Ihre Raffstores",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Prüfen", text: "Vor dem Start sehen wir uns Lamellen, Bänder und Führungen an. Sichtbare Schäden besprechen wir mit Ihnen." },
            { title: "Bürsten", text: "Weiche Bürsten erfassen mehrere Lamellen auf einmal. Das Wasser läuft dabei mit." },
            { title: "Abspülen", text: "Das entmineralisierte Wasser nimmt den gelösten Schmutz mit. Es trocknet in der Regel ohne Kalkflecken ab." },
            { title: "Nachsehen", text: "Wir prüfen das Ergebnis selbst und arbeiten nach, wo es nötig ist." },
          ],
        },
      ],
    },
    {
      id: "einsatz",
      title: "Aus unseren Einsätzen",
      layout: "breit",
      blocks: [{ kind: "galerie", film: true, photos: ["raffstoreEinsatz", "raffstoreFlechten", "raffstoreLamellen"] }],
    },
    {
      id: "warum",
      title: "Warum lohnt sich die Reinigung?",
      blocks: [
        {
          kind: "text",
          text: [
            "Raffstores hängen das ganze Jahr im Wetter. Staub, Pollen und Ruß setzen sich auf den Lamellen und in den Führungen fest. Mit der Zeit wird daraus ein fester Belag.",
            "Das sieht man von außen und von innen. Und der Belag sitzt dort, wo sich die Anlage bewegt.",
          ],
        },
        {
          kind: "liste",
          items: [
            "Staub und Ruß verstärken den Abrieb an Lamellen und Bändern. Regelmäßige Reinigung beugt vor.",
            "Saubere Lamellen lassen das Haus gepflegt aussehen.",
            "Raffstores sind teuer. Regelmäßige Pflege hilft, sie lange zu nutzen.",
          ],
        },
      ],
    },
    {
      id: "wie-oft",
      title: "Wie oft sollten Raffstores gereinigt werden?",
      blocks: [
        {
          kind: "text",
          text: "Meist reicht ein- bis zweimal im Jahr. Es kommt darauf an, wo das Gebäude steht.",
        },
        {
          kind: "tabelle",
          caption: "Empfehlung für die Reinigung von Raffstores nach Lage",
          head: ["Lage", "Unsere Empfehlung"],
          rows: [
            ["Ruhige Lage, wenig Bäume", "Einmal im Jahr"],
            ["An einer viel befahrenen Straße", "Zweimal im Jahr"],
            ["Wetterseite oder viel Pollenflug", "Zweimal im Jahr"],
            ["Neben einer Baustelle", "Nach dem Ende der Bauarbeiten, danach wie gewohnt"],
          ],
        },
        { kind: "text", text: "Nennt die Anleitung Ihrer Anlage kürzere Abstände, gelten diese." },
      ],
      danach: { scene: "objekt-lamellen", position: "50% 55%" },
    },
    {
      id: "selbst",
      title: "Kann ich Raffstores selbst reinigen?",
      blocks: [
        {
          kind: "text",
          text: "Ja, wenn es wenige sind und Sie sicher vom Boden aus herankommen. Die Lamellen sind aus dünnem Aluminium und verbiegen leicht. Deshalb gilt:",
        },
        {
          kind: "umfang",
          ja: {
            title: "Das ist in Ordnung",
            items: ["Weiches Tuch oder weiche Bürste", "Klares Wasser, bei Bedarf ein mildes Mittel", "Wenig Druck, eine Lamelle nach der anderen"],
          },
          nein: {
            title: "Das schadet der Anlage",
            items: ["Hochdruckreiniger und Dampf", "Scharfe oder scheuernde Mittel", "Eine Leiter an den Raffstore lehnen oder an den Lamellen ziehen"],
          },
        },
        {
          kind: "text",
          text: "Bei vielen Raffstores oder in oberen Stockwerken lassen Sie das besser uns machen. Mehr dazu steht im [Ratgeber zur Raffstore-Reinigung](/wissen/raffstore-reinigen).",
        },
      ],
    },
    {
      id: "kosten",
      title: "Was kostet die Reinigung von Raffstores?",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Einen festen Preis pro Raffstore nennen wir nicht, weil jedes Gebäude anders ist. Diese Punkte bestimmen Ihr Angebot:",
        },
        {
          kind: "tabelle",
          caption: "Was den Preis der Raffstore-Reinigung bestimmt",
          head: ["Punkt", "Warum er zählt"],
          rows: [
            ["Anzahl und Größe", "Mehr Lamellen brauchen mehr Zeit. Viele Raffstores an einem Termin lohnen sich, weil wir nur einmal anfahren und aufbauen."],
            ["Höhe und Zugang", "Im Erdgeschoss geht es schneller als im dritten Stock über einem Glasdach."],
            ["Verschmutzung", "Ein Belag aus mehreren Jahren braucht mehr als einen Durchgang."],
            ["Turnus", "Wer regelmäßig reinigen lässt, hat weniger festen Schmutz."],
            ["Fenster gleich mit", "Eine Anfahrt für beides spart Aufwand."],
          ],
        },
        {
          kind: "text",
          text: "Für ein erstes Gespräch reichen die Anzahl der Raffstores, das Stockwerk und zwei Fotos: eines vom ganzen Gebäude, eines aus der Nähe.",
        },
      ],
    },
    {
      id: "fuer-wen",
      title: "Für Firmen, Hausverwaltungen und Privathäuser",
      blocks: [
        {
          kind: "angaben",
          items: [
            { term: "Firmen", text: "Wir arbeiten die Fassade Seite für Seite ab. Die Termine legen wir so, dass Ihr Betrieb weiterlaufen kann." },
            { term: "Hausverwaltungen", text: "Wir legen die Wohnungen eines Hauses auf Sammeltermine. Dann fahren wir nur einmal an." },
            { term: "Privathäuser", text: "Einmalig oder zu festen Terminen im Jahr. Auf Wunsch reinigen wir die Fenster gleich mit." },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Reinigen Sie Raffstores auch in Balingen, Albstadt und Rottweil?",
      answer:
        "Ja. Wir kommen von Meßstetten aus nach [Balingen](/standorte/balingen), [Albstadt](/standorte/albstadt), [Rottweil](/standorte/rottweil) und in die Orte dazwischen. Besichtigung und Angebot sind kostenlos.",
    },
    {
      question: "Haben Sie Erfahrung mit Raffstores?",
      answer: "Ja. Dieses Verfahren haben wir bereits bei mehreren Objekten eingesetzt.",
    },
    {
      question: "Müssen die Raffstores abgebaut werden?",
      answer: "Nein. Wir reinigen sie am Gebäude.",
    },
    {
      question: "Was ist Reinwasser?",
      answer:
        "Reinwasser ist entmineralisiertes Wasser. Ihm fehlen Kalk und andere Mineralien. Deshalb trocknet es in der Regel ohne Flecken ab. Mehr dazu steht im [Ratgeber zum Reinwasser-Verfahren](/wissen/reinwasser-verfahren).",
    },
    {
      question: "Können die Lamellen dabei kaputtgehen?",
      answer:
        "Das Verfahren ist schonend. Wir arbeiten ohne Hochdruck und mit weichen Bürsten. Vor dem Start prüfen wir die Anlage auf sichtbare Schäden und besprechen sie mit Ihnen.",
    },
    {
      question: "Reinigen Sie auch die Fenster dahinter?",
      answer:
        "Ja. Beides zusammen ist praktisch, weil wir nur einmal anfahren. Sagen Sie es gleich in der Anfrage, dann planen wir die [Fensterreinigung](/leistungen/fenster-glasreinigung) mit ein.",
    },
    {
      question: "Was müssen wir vorbereiten?",
      answer:
        "Fahren Sie die Raffstores ganz herunter und schalten Sie die Automatik aus. Wir müssen ans Gebäude kommen. Ein Wasseranschluss am Gebäude hilft. Dabei sein müssen Sie meist nicht.",
    },
    {
      question: "Was passiert bei schlechtem Wetter?",
      answer: "Bei Frost, Sturm oder starkem Regen verschieben wir den Termin gemeinsam mit Ihnen.",
    },
    {
      question: "Kommen Sie auch für ein einzelnes Haus?",
      answer:
        "Ja, im Zollernalbkreis, in Rottweil und Umgebung. In Stuttgart oder am Bodensee übernehmen wir nur größere Aufträge. Fragen Sie einfach an.",
    },
    {
      question: "Kann ich die Kosten von der Steuer absetzen?",
      answer:
        "Oft ja, wenn Sie selbst in dem Haus wohnen. Reinigung im eigenen Haushalt zählt zu den haushaltsnahen Dienstleistungen. Sie können 20 Prozent der Arbeitskosten abziehen, höchstens 4.000 Euro im Jahr. Dafür brauchen Sie eine Rechnung und müssen überweisen. Im Zweifel hilft Ihr Steuerbüro.",
    },
  ],
  related: {
    items: [
      { href: "/leistungen/fenster-glasreinigung", title: "Fenster- und Glasreinigung", line: "Am besten am selben Termin wie die Raffstores." },
      { href: "/leistungen/fassadenreinigung", title: "Fassadenreinigung", line: "Wenn auch die Flächen dazwischen dran sind." },
      { href: "/wissen/raffstore-reinigen", title: "Ratgeber: Raffstore reinigen", line: "Was Sie selbst tun können und was die Hersteller sagen." },
    ],
  },
  cta: {
    title: "Wie viele Raffstores sind es?",
    text: "Schreiben Sie uns Anzahl und Stockwerk. Besichtigung und Angebot sind kostenlos und unverbindlich.",
    photo: "raffstoreEinsatz",
  },
  updatedAt: "2027-01-01",
};
