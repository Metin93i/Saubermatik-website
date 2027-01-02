import type { GuideContent } from "@/content/types";

export const reinwasser: GuideContent = {
  slug: "reinwasser-verfahren",
  path: "/wissen/reinwasser-verfahren",
  line: "Wie es wirkt, was es kann und wo es nicht passt.",
  meta: {
    title: "Fensterreinigung mit Reinwasser erklärt",
    description:
      "Was ist Reinwasser und warum bleiben keine Kalkflecken? Das Verfahren einfach erklärt, mit Vorteilen, Grenzen und Vergleich zur klassischen Glasreinigung.",
  },
  crumb: "Reinwasser",
  h1: "Fensterreinigung mit Reinwasser: So funktioniert sie",
  lead:
    "Reinwasser ist Leitungswasser, dem ein Gerät die Mineralien entzogen hat. Damit reinigt man Glas und Rahmen mit einer weichen Bürste an einer langen Stange. Im Wasser ist kein Kalk mehr. Deshalb trocknet die Scheibe ohne Kalkflecken und muss in der Regel nicht abgezogen werden. Vieles geht so vom Boden aus.",
  bild: { photo: "glasfassade", position: "50% 30%" },
  sections: [
    {
      id: "herstellung",
      title: "Wie wird aus Leitungswasser Reinwasser?",
      blocks: [
        {
          kind: "text",
          text: "In Leitungswasser sind Kalk und andere Mineralien gelöst. Trocknet ein Tropfen auf der Scheibe, bleiben sie als Fleck zurück. Ein Filter holt sie vorher heraus. Es gibt zwei Techniken, oft arbeiten sie nacheinander:",
        },
        {
          kind: "angaben",
          items: [
            { term: "Umkehrosmose", text: "Das Wasser wird durch eine sehr feine Membran gedrückt. Die Mineralien bleiben zurück. Das ist gut für Gegenden mit hartem Wasser." },
            { term: "Harzfilter", text: "Ein Harz bindet die Mineralien. Es muss regelmäßig erneuert werden. Das passt eher zu weichem Wasser und kleineren Mengen." },
            { term: "Kontrolle", text: "Ein Messgerät zeigt, wie viele Mineralien noch im Wasser sind. Das Ziel ist null." },
          ],
        },
      ],
    },
    {
      id: "vergleich",
      title: "Reinwasser oder Abzieher: Was passt wann?",
      blocks: [
        {
          kind: "tabelle",
          caption: "Vergleich der beiden Verfahren in der Glasreinigung",
          head: ["Punkt", "Reinwasser und Stange", "Einwascher und Abzieher"],
          rows: [
            ["Gut geeignet für", "Fenster und Fassaden außen, auch weiter oben", "Fenster innen, nach Bauarbeiten, fettige Scheiben"],
            ["Wasser", "Entmineralisiert, in der Regel ohne Reinigungsmittel", "Wasser mit etwas Reinigungsmittel"],
            ["Abziehen", "In der Regel nicht nötig", "Ja, jede Scheibe von Hand"],
            ["Rahmen", "Lassen sich mit abbürsten und spülen", "Werden getrennt abgewischt"],
            ["Arbeitsplatz", "Oft vom Boden aus", "Direkt an der Scheibe"],
          ],
        },
        {
          kind: "text",
          text: "Keines der beiden ist immer besser. Saubermatik nutzt oft beides: außen die Stange, innen den Abzieher.",
        },
      ],
    },
    {
      id: "sicherheit",
      title: "Sicherer, weil die\u00a0Leiter oft wegfällt",
      blocks: [
        {
          kind: "text",
          text: [
            "Leitern sind bei der Glasreinigung nur die Ausnahme. Sie dürfen laut BG BAU nur benutzt werden, wenn andere Arbeitsmittel nicht verhältnismäßig sind. Die BG BAU ist die Berufsgenossenschaft für das Bauen und das Reinigen von Gebäuden.",
            "Die Regeln der gesetzlichen Unfallversicherung nennen Teleskopstangen als Verfahren ohne Absturzgefahr. Wie weit man damit an Ihrem Gebäude kommt, klären wir vorher, zum Beispiel mit Fotos.",
          ],
        },
      ],
    },
    {
      id: "grenzen",
      title: "Wo Reinwasser an Grenzen stößt",
      blocks: [
        {
          kind: "text",
          text: "Reines Wasser löst viel, aber nicht alles. In diesen Fällen braucht es einen zweiten Durchgang oder ein anderes Verfahren:",
        },
        {
          kind: "tabelle",
          caption: "Situationen, in denen Reinwasser nicht reicht",
          head: ["Situation", "Was dahintersteckt"],
          rows: [
            ["Sehr starker Schmutz", "Dann sind zwei Durchgänge nötig. An Straßen und bei viel Pollen kann zusätzliches Abziehen helfen."],
            ["Nach Bauarbeiten", "Sand und Mörtel können unter der Bürste das Glas zerkratzen. Hier reinigt man klassisch mit viel Wasser."],
            ["Fett", "Fett löst sich in reinem Wasser schlecht. Küchenfenster reinigt man besser mit Mittel."],
            ["Geölte oder lasierte Holzrahmen", "Reinwasser kann Öle aus dem Holz lösen. Der Hersteller Unger rät hier ab."],
            ["Alte, undichte Dichtungen", "Aus den Fugen läuft Schmutz nach und hinterlässt Spuren."],
            ["Frost", "Das Wasser gefriert auf der Scheibe und auf dem Gehweg."],
            ["Innenräume", "Ablaufendes Wasser würde Fensterbank und Boden nass machen."],
          ],
        },
      ],
    },
    {
      id: "erste-reinigung",
      title: "Die erste Reinigung macht mehr Arbeit",
      blocks: [
        {
          kind: "text",
          text: "Wurde das Glas bisher mit Reinigungsmittel geputzt, sitzen oft noch Reste in den Dichtungen. Sie können bei den ersten zwei bis drei Reinigungen mit Reinwasser nachlaufen. Danach wird es einfacher. Wer regelmäßig reinigen lässt, hat also mehr davon.",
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
            { href: "https://www.kaercher.com/de/professional/know-how/glasfassadenreinigung.html", title: "Kärcher: Glasfassadenreinigung" },
            { href: "https://www.ungerglobal.com/fileadmin/user_upload/downloads/anleitungen/Unger-HydroPower-Ultra-Anleitung.pdf", title: "Unger: Anleitung für Reinwasser-Filter (PDF)" },
            { href: "https://www.rationell-reinigen.de/glasreinigung-in-reinster-form-214663/", title: "Fachzeitschrift rationell reinigen: Glasreinigung mit Reinwasser" },
            { href: "https://www.bgbau.de/fileadmin/Medien-Objekte/Medien/Bausteine/c_334/c_334.pdf", title: "BG BAU: Leitern in der Glas- und Fassadenreinigung (PDF)" },
            { href: "https://www.bgbau.de/fileadmin/Medien-Objekte/Medien/DGUV-Regeln/101_605.pdf", title: "DGUV Regel 101-605: Branche Gebäudereinigung (PDF)" },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Nach der Reinigung stehen noch Tropfen auf der Scheibe. Ist das richtig?",
      answer: "Ja. Das Wasser darf auf der Scheibe trocknen. Weil kein Kalk darin ist, bleiben in der Regel keine Flecken zurück.",
    },
    {
      question: "Kommt Reinwasser ganz ohne Reinigungsmittel aus?",
      answer: "In der Regel ja, bei normalem Schmutz außen. Bei Fett, Kleber oder Farbe reicht reines Wasser nicht.",
    },
    {
      question: "Kann man auch Raffstores mit Reinwasser reinigen?",
      answer:
        "Ja, so arbeiten wir. Wir reinigen die Lamellen mit weichen Bürsten und spülen mit entmineralisiertem Wasser. WAREMA rät allgemein zu kalkarmem Wasser. Von Reinwasser spricht der Hersteller nicht. Mehr dazu steht im [Ratgeber zur Raffstore-Reinigung](/wissen/raffstore-reinigen).",
    },
    {
      question: "Geht das auch im Winter?",
      answer: "An frostfreien Tagen ja. Bei Frost nicht, weil das Wasser auf Glas und Gehweg gefriert.",
    },
  ],
  related: {
    title: "Weiterlesen",
    items: [
      { href: "/leistungen/fenster-glasreinigung", title: "Fenster- und Glasreinigung", line: "Unsere Leistung im Überblick." },
      { href: "/wissen/raffstore-reinigen", title: "Ratgeber: Raffstore reinigen", line: "Anleitung und Angaben der Hersteller." },
      { href: "/leistungen/fassadenreinigung", title: "Fassadenreinigung", line: "Wenn auch die Flächen dazwischen dran sind." },
    ],
  },
  cta: { title: "Wie hoch sind Ihre Fenster?", text: "Schicken Sie uns ein Foto. Wir sagen Ihnen, welches Verfahren passt. Das Angebot ist kostenlos und unverbindlich.", photo: "glasStange" },
  updatedAt: "2027-01-02",
};
