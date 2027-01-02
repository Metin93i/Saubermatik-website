import type { GuideContent } from "@/content/types";

export const bauendreinigung: GuideContent = {
  slug: "bauendreinigung",
  path: "/wissen/bauendreinigung",
  line: "Umfang, Zuständigkeit und Checkliste vor dem Einzug.",
  meta: {
    title: "Bauendreinigung: Was gehört dazu, wer zahlt?",
    description:
      "Was zur Reinigung nach dem Bau gehört, was Baufirmen selbst wegräumen und was bei VOB und BGB gilt. Mit Checkliste vor dem Einzug für private Bauherren.",
  },
  crumb: "Bauendreinigung",
  h1: "Bauendreinigung: Was gehört dazu und wer zahlt?",
  lead:
    "Zur Bauendreinigung gehören Glas, Rahmen, Türen, Böden und Bäder. Baustaub, Folien und Aufkleber kommen weg. Wer zahlt, regelt der Bauvertrag. Ist das Regelwerk VOB vereinbart, beseitigt jede Baufirma den Schmutz ihrer eigenen Arbeit. Die Feinreinigung am Ende ist damit nicht abgedeckt. Fehlt sie im Vertrag, zahlt sie meist der Bauherr.",
  bild: { modell: "grund" },
  sections: [
    {
      id: "umfang",
      title: "Was gehört zur Reinigung nach dem Bau?",
      layout: "breit",
      blocks: [
        {
          kind: "text",
          text: "Zur Bauendreinigung gehören Glas, Türen, Böden, Bäder und alle Flächen mit Baustaub. Sie heißt auch Feinreinigung, Baufeinreinigung oder Bauschlussreinigung. Davor gibt es zwei andere Schritte:",
        },
        {
          kind: "tabelle",
          caption: "Drei Schritte der Reinigung auf einer Baustelle",
          head: ["Schritt", "Wann", "Was passiert"],
          rows: [
            ["Grobreinigung", "Während der Bauzeit, vor dem Estrich", "Reste von Mörtel, Gips, Holz und Verpackung kommen weg"],
            ["Zwischenreinigung", "Bei Bedarf zwischen zwei Arbeiten", "Die nächste Firma findet saubere Flächen vor"],
            ["Feinreinigung", "Wenn alles fertig ist, vor dem Einzug", "Die Räume werden so sauber, dass man sie nutzen kann"],
          ],
        },
        {
          kind: "umfang",
          ja: {
            title: "Gehört in der Regel zur Feinreinigung",
            items: [
              "Glas, Rahmen, Falze und Beschläge",
              "Türen, Schalter, Heizkörper und Fensterbänke",
              "Böden",
              "Bad und WC mit Becken, Dusche und Spiegel",
              "Schutzfolien und Aufkleber",
            ],
          },
          nein: {
            title: "Vorher extra klären",
            items: ["Bauschutt und Verpackungen abfahren", "Farbe, Kleber oder Zement, die sehr fest sitzen", "Fassade und Außenanlage"],
          },
        },
      ],
    },
    {
      id: "wer-zahlt",
      title: "Wer zahlt die Feinreinigung?",
      blocks: [
        {
          kind: "text",
          text: "Wer die Feinreinigung nach dem Bau bezahlt, regelt der Bauvertrag. Steht dort nichts, beauftragt und bezahlt sie meist der Bauherr.",
        },
        {
          kind: "angaben",
          items: [
            { term: "Sie bauen mit mehreren Firmen", text: "Beauftragen Sie die Feinreinigung am besten getrennt." },
            { term: "Sie kaufen vom Bauträger", text: "Lesen Sie die Baubeschreibung. Dort sollte stehen, wie sauber das Haus übergeben wird." },
            {
              term: "Sie vermieten",
              text: "Auf die Mieter [umlegen](/wissen/kosten-treppenhausreinigung#umlage) können Sie die Kosten in der Regel nicht.",
            },
          ],
        },
        {
          kind: "text",
          text: "Soll eine Baufirma die Feinreinigung bezahlen, muss das vorher in ihrem Vertrag stehen. Am Ende lässt sich feiner Staub oft keiner Firma mehr zuordnen.",
        },
      ],
    },
    {
      id: "vertrag",
      title: "VOB oder BGB: Was ist der Unterschied?",
      layout: "breit",
      blocks: [
        {
          kind: "text",
          text: "Im VOB-Vertrag ist geregelt, dass jede Baufirma ihren eigenen Schmutz beseitigt. Im BGB-Vertrag kommt es vor allem darauf an, was Sie vereinbart haben. VOB heißt Vergabe- und Vertragsordnung für Bauleistungen. BGB heißt Bürgerliches Gesetzbuch.",
        },
        {
          kind: "tabelle",
          caption: "Reinigung auf der Baustelle im VOB-Vertrag und im BGB-Vertrag",
          head: ["Punkt", "VOB-Vertrag", "BGB-Vertrag"],
          rows: [
            ["Was ist das?", "Zu Gesetz und Vertrag kommen die Regeln der VOB dazu. Sie sind selbst kein Gesetz.", "Es gelten das Gesetz und Ihr Vertrag."],
            ["Wann gilt es?", "Nur wenn die VOB ausdrücklich vereinbart ist", "Wenn die VOB nicht vereinbart ist"],
            ["Schmutz der eigenen Arbeit", "Jede Firma beseitigt ihn. Das ist im Preis enthalten. So steht es in der Norm DIN 18299. Sie gehört zur VOB, Teil C.", "DIN 18299 gilt nicht automatisch. Schreiben Sie das Aufräumen in den Vertrag."],
            ["Feinreinigung am Ende", "Extra vereinbaren", "Extra vereinbaren"],
          ],
        },
        {
          kind: "text",
          text: "Wenn Sie privat bauen, sehen Sie zuerst nach, ob die VOB in Ihrem Vertrag steht. Wer sich mit dem Bauen nicht auskennt, muss den ganzen Text der VOB/B in der Regel vor der Unterschrift bekommen. Teil B enthält die Regeln für den Vertrag.",
        },
      ],
    },
    {
      id: "zeitpunkt",
      title: "Wann ist der richtige Zeitpunkt?",
      blocks: [
        {
          kind: "text",
          text: "Die Feinreinigung ist dran, wenn alle Handwerker im Haus fertig sind. Sonst legt sich neuer Staub auf die sauberen Flächen. Planen Sie nach der letzten staubigen Arbeit etwas Abstand ein.",
        },
      ],
    },
    {
      id: "fenster",
      title: "Wie werden die Fenster sauber?",
      blocks: [
        {
          kind: "text",
          text: "Fenster reinigt man nach dem Bau mit viel sauberem Wasser und nie trocken. Das empfiehlt der Bundesverband Flachglas. Darauf kommt es an:",
        },
        {
          kind: "liste",
          items: [
            "Zement, Putz und Mörtel können Glas angreifen. Spritzer sofort mit viel Wasser abspülen.",
            "Ganze Scheiben nicht mit Klinge oder Glashobel abschaben. Das kann Kratzer machen.",
            "Keine Säuren und keine Laugen verwenden.",
          ],
        },
        {
          kind: "text",
          text: "Auch die erste Reinigung kann nicht jede Spur vom Bau entfernen. Deshalb hilft schon während der Bauzeit eine Schutzfolie vor dem Fenster. Wie wir arbeiten, steht auf der Seite [Fenster- und Glasreinigung](/leistungen/fenster-glasreinigung).",
        },
      ],
    },
    {
      id: "checkliste",
      title: "Checkliste vor dem Einzug",
      layout: "breit",
      blocks: [
        {
          kind: "text",
          text: "Vor dem Einzug ins neue Haus gilt: erst Schäden notieren, dann reinigen, dann einräumen.",
        },
        {
          kind: "schritte",
          items: [
            { title: "Vertrag lesen", text: "Wer räumt auf? Ist die Feinreinigung enthalten?" },
            { title: "Arbeiten abschließen", text: "Auch Bohren und Schleifen sind erledigt." },
            { title: "Räume leeren", text: "Bauschutt, Verpackungen und Werkzeug sind aus dem Haus." },
            { title: "Schäden notieren", text: "Machen Sie Fotos von Kratzern. Melden Sie alles der Baufirma, bevor gereinigt wird." },
            { title: "Hinweise sammeln", text: "Legen Sie die Pflegehinweise für Böden, Fliesen und Küche bereit." },
            { title: "Anschlüsse prüfen", text: "Für die Reinigung braucht man Strom und Wasser." },
            { title: "Gemeinsam ansehen", text: "Gehen Sie mit der Reinigungsfirma bei Tageslicht durch alle Räume. Manche Kratzer sieht man erst auf sauberem Glas. Melden Sie auch diese sofort der Baufirma. Dann kommen die Möbel." },
          ],
        },
      ],
    },
    {
      id: "anfrage",
      title: "Was bestimmt den Preis?",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Der Preis einer Bauendreinigung hängt vor allem von Fläche, Glas und Verschmutzung ab. Diese Angaben helfen für ein Angebot:",
        },
        {
          kind: "liste",
          items: [
            "Ort, Wohnfläche und Zahl der Räume",
            "Zahl und Größe der Fenster",
            "Böden, zum Beispiel Fliesen, Holz oder Vinyl",
            "Was noch klebt: Folien, Farbe, Kleber oder Zement",
            "Wann die Handwerker fertig sind und wann Sie einziehen",
          ],
        },
        {
          kind: "text",
          text: "Saubermatik Reinigungsservice arbeitet im Zollernalbkreis, in Rottweil und Umgebung, auch für private Bauherren. Schicken Sie uns Fotos und die Angaben aus der Liste. Im schriftlichen Angebot steht dann, welche Arbeiten enthalten sind.",
        },
        {
          kind: "links",
          items: [{ href: "/leistungen/grundreinigung", title: "Grund- und Bauendreinigung", line: "Ablauf und Vorbereitung bei uns." }],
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
            { href: "https://dejure.org/gesetze/VOB-B/1.html", title: "§ 1 VOB/B: Art und Umfang der Leistung" },
            {
              href: "https://www.haufe.de/id/beitrag/14-bauvertrag-d-vereinbarung-der-vobb-HI16114439.html",
              title: "Haufe: Bauvertrag, Vereinbarung der VOB/B",
            },
            {
              href: "https://www.bauprofessor.de/schlussreinigung-sauber-uebergeben-statt-teuer-nachbessern/",
              title: "Bauprofessor: Schlussreinigung auf der Baustelle, mit DIN 18299",
            },
            {
              href: "https://www.gggr.de/dateien/pdfs/vergabehandbuch/06_baureinigung.pdf",
              title: "RAL-Gütegemeinschaft Gebäudereinigung: Vergabehandbuch, Baureinigung (PDF)",
            },
            {
              href: "https://www.semcoglas.com/fileadmin/Service/Merkblaetter/Merkblaetter_Bundesverband_Flachglas/BF_Merkblatt_Lizenz_Semcoglas_Holding_012_2012-Reinigung.pdf",
              title: "Bundesverband Flachglas: Merkblatt 012, Reinigung von Glas, 2016 (PDF)",
            },
            {
              href: "https://haufe.de/recht/deutsches-anwalt-office-premium/reinigungskosten_idesk_PI17574_HI639295.html",
              title: "Haufe: Reinigungskosten als Betriebskosten",
            },
          ],
          zusatz: "Das ist eine Übersicht und keine Rechtsberatung.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Kann ich nach dem Bau selbst putzen?",
      answer:
        "Ja, vieles geht selbst, zum Beispiel saugen, Folien abziehen und feucht wischen. Bei Zementresten, Kleber und empfindlichen Böden hilft ein Fachbetrieb. Das falsche Mittel kann Flächen beschädigen.",
    },
    {
      question: "Nimmt die Reinigungsfirma auch Bauschutt mit?",
      answer: "Das ist nicht selbstverständlich. Klären Sie vor dem Auftrag, wer den Schutt abfährt und wer das bezahlt.",
    },
    {
      question: "Was heißt „besenrein“ nach dem Bau?",
      answer:
        "Meist ist damit nur gemeint, dass der Boden gekehrt und grober Schmutz weg ist. Glas, Bad und Türen sind dann oft noch staubig. Lassen Sie sich aufschreiben, was Ihre Baufirma darunter versteht.",
    },
    {
      question: "Brauche ich eine Bauendreinigung auch nach einer Renovierung?",
      answer:
        "Oft ja, denn beim Schleifen und Bohren entsteht feiner Staub. Bei nur einem Raum ist der Aufwand kleiner. Halten Sie die Türen zu den anderen Räumen geschlossen.",
    },
  ],
  related: {
    title: "Weiterlesen",
    items: [
      { href: "/wissen/unterhaltsreinigung-oder-grundreinigung", title: "Ratgeber: Unterhalts- oder Grundreinigung", line: "Der Unterschied und wann Sie was brauchen." },
      { href: "/wissen/reinigungsangebote-vergleichen", title: "Ratgeber: Angebote vergleichen", line: "Worauf Sie außer dem Preis achten sollten." },
      { href: "/leistungen/fenster-glasreinigung", title: "Fenster- und Glasreinigung", line: "Baustaub sitzt auch auf Glas und Rahmen." },
    ],
  },
  cta: {
    title: "Wann sind Ihre Handwerker fertig?",
    text: "Nennen Sie uns Ort, Fläche und den geplanten Einzug. Das Angebot ist kostenlos und unverbindlich.",
    photo: "glasfassade",
  },
  updatedAt: "2027-01-02",
};
