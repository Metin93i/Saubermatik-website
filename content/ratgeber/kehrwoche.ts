import { RAEUMREGELN } from "@/content/orte/raeumregeln";
import type { GuideContent } from "@/content/types";

export const kehrwoche: GuideContent = {
  slug: "kehrwoche",
  path: "/wissen/kehrwoche",
  line: "Wer putzen muss, wann eine Firma übernimmt und wer zahlt.",
  meta: {
    title: "Kehrwoche: Wer putzen muss und wer zahlt",
    description:
      "Wer muss in der Kehrwoche putzen? Was im Mietvertrag stehen muss, wann eine Firma übernehmen darf, wer den Gehweg kehrt. Mit Muster für den Putzplan.",
  },
  crumb: "Kehrwoche",
  h1: "Kehrwoche: Wer muss putzen und darf eine Firma ran?",
  lead:
    "Mieter müssen in der Kehrwoche nur putzen, wenn es im Mietvertrag steht oder in einer Hausordnung, die zum Vertrag gehört. Eine Firma darf die Arbeit übernehmen. Beauftragt sie ein Mieter, zahlt er selbst. Will der Vermieter auf eine Firma umstellen, braucht er in der Regel die Zustimmung der Mieter.",
  bild: { scene: "objekt-treppenhaus" },
  sections: [
    {
      id: "pflicht",
      title: "Wer muss das Treppenhaus putzen?",
      blocks: [
        {
          kind: "text",
          text: "Um das Treppenhaus muss sich der Vermieter kümmern, wenn nichts anderes vereinbart ist. In der Kehrwoche putzen die Bewohner reihum. Das müssen Mieter nur, wenn es eine gültige Regel gibt:",
        },
        {
          kind: "angaben",
          items: [
            { term: "Mietvertrag", text: "Steht die Kehrwoche im Vertrag, müssen Mieter in der Regel putzen." },
            { term: "Hausordnung", text: "Sie zählt, wenn sie wirksam zum Mietvertrag gehört." },
            { term: "Aushang", text: "Ein Zettel im Flur reicht allein nicht aus." },
            { term: "Später geändert", text: "Der Vermieter kann die Pflicht später nicht allein einführen. Die Mieter müssen zustimmen." },
          ],
        },
        {
          kind: "text",
          text: "Nicht jede Klausel ist wirksam. Bei Streit helfen ein Mieterverein, ein Eigentümerverband oder ein Anwalt.",
        },
      ],
    },
    {
      id: "firma",
      title: "Darf eine Firma die Kehrwoche machen?",
      layout: "breit",
      blocks: [
        {
          kind: "text",
          text: "Ja, eine Firma darf die Kehrwoche übernehmen. Wer sie bezahlt, hängt vom Vertrag ab und davon, wer sie beauftragt.",
        },
        {
          kind: "tabelle",
          caption: "Wer die Firma für die Kehrwoche bezahlt",
          head: ["Fall", "Wer zahlt", "Gut zu wissen"],
          rows: [
            ["Ein Mieter gibt seine Woche ab", "Der Mieter selbst", "Er bleibt dafür verantwortlich, dass ordentlich geputzt wird."],
            ["Der Vermieter beauftragt die Firma, und laut Mietvertrag zahlen die Mieter solche Kosten mit", "Die Mieter über die Nebenkosten", "Die Kosten müssen nötig und angemessen sein."],
            ["Bisher putzen die Mieter, der Vermieter will umstellen", "Ohne Zustimmung oft der Vermieter", "Nötig ist in der Regel das Ja der betroffenen Mieter. Eine Mehrheit im Haus genügt nicht."],
          ],
        },
        {
          kind: "text",
          text: [
            "Ein Beispiel: Mieter putzten selbst, und die Vermieterin hatte nichts beanstandet. Dann beauftragte sie eine Firma. Ein Mieter zahlte nicht. Das Amtsgericht Neubrandenburg gab ihm 2021 recht. Die Vermieterin konnte nicht zeigen, dass die Firma nötig war. Andere Gerichte können anders entscheiden.",
            "Was den Preis bestimmt, steht im Ratgeber [Was kostet eine Treppenhausreinigung?](/wissen/kosten-treppenhausreinigung)",
          ],
        },
      ],
    },
    {
      id: "streit",
      title: "Was tun, wenn jemand nicht putzt?",
      blocks: [
        {
          kind: "text",
          text: "Putzt ein Mieter trotz Pflicht nicht, kann der Vermieter ihn abmahnen und ihm eine Frist setzen. So gehen Sie als Vermieter vor:",
        },
        {
          kind: "schritte",
          items: [
            { title: "Reden", text: "Vielleicht ist nur unklar, wer an der Reihe ist." },
            { title: "Aufschreiben", text: "Notieren Sie, was wann schmutzig war. Im Streit müssen Sie das zeigen können." },
            { title: "Frist setzen", text: "Mahnen Sie schriftlich ab. Nennen Sie ein Datum, bis zu dem geputzt sein muss." },
            { title: "Firma beauftragen", text: "Ist bis dahin nicht geputzt, können Sie die Kosten in der Regel vom Mieter verlangen." },
          ],
        },
        {
          kind: "text",
          text: "Eine Kündigung ist nur in schweren Fällen möglich. Das Landgericht Hanau lehnte sie 2022 in einem Fall ab. Dort hatte ein Mieter trotz Abmahnung mehrfach nicht geputzt.",
        },
      ],
    },
    {
      id: "weg",
      title: "Was gilt in einer WEG?",
      blocks: [
        {
          kind: "text",
          text: [
            "In einer Eigentümergemeinschaft, kurz WEG, ist umstritten, ob die Mehrheit alle Eigentümer zum Putzen verpflichten kann.",
            "Das Landgericht Stuttgart hielt einen Beschluss zur Kehrwoche für gültig. Der Bundesgerichtshof entschied 2012 beim Schneeräumen anders: Dort war ein solcher Beschluss von Anfang an ungültig. Nötig ist eine Vereinbarung aller Eigentümer. Der Fachverlag Haufe hält auch Beschlüsse zum Reinigen für ungültig.",
            "Lassen Sie so einen Beschluss vorher rechtlich prüfen. Oder sprechen Sie in der Versammlung über eine Firma.",
          ],
        },
      ],
    },
    {
      id: "gehweg",
      title: "Wer muss den Gehweg kehren?",
      layout: "breit",
      blocks: [
        {
          kind: "text",
          text: "Den Gehweg vor dem Haus müssen die Anlieger kehren, wenn die Satzung der Stadt das vorschreibt. Anlieger sind vor allem die Eigentümer, je nach Satzung auch Mieter. So eine Regel gibt es zum Beispiel in diesen vier Städten:",
        },
        {
          kind: "tabelle",
          caption: "Gehweg reinigen: Regeln in vier Städten",
          head: ["Stadt", "Was weg muss", "Was noch gilt"],
          rows: [
            ["[Meßstetten](/standorte/messstetten)", "Schmutz, Unrat, Unkraut und Laub", "Auch rund um Straßenbäume, Kehricht sofort beseitigen"],
            ["[Hechingen](/standorte/hechingen)", "Schmutz, Unrat, Unkraut und Laub", "Kehricht sofort beseitigen, nicht zum Nachbarn oder in die Straßenrinne kehren"],
            ["[Spaichingen](/standorte/spaichingen)", "Schmutz, Unrat, Unkraut und Laub", "Nach Bedarf, beim Kehricht gilt dasselbe wie in Hechingen"],
            ["[Tübingen](/standorte/tuebingen)", "Schmutz, Unrat und Laub", "Nach Bedarf, mindestens einmal pro Woche"],
          ],
        },
        {
          kind: "text",
          text: "Auch in Balingen und Tuttlingen müssen Anlieger den Gehweg sauber halten. Wohnen Sie woanders, fragen Sie im Rathaus nach der Satzung. Für Schnee und Eis gibt es einen eigenen Ratgeber: [Räum- und Streupflicht](/wissen/raeum-und-streupflicht).",
        },
      ],
    },
    {
      id: "muster",
      title: "Muster für einen Putzplan",
      layout: "breit",
      blocks: [
        {
          kind: "text",
          text: "Ein guter Putzplan für die Kehrwoche sagt, wer wann was putzt. Schreiben Sie Wohnungen statt Namen auf.",
        },
        {
          kind: "tabelle",
          caption: "Muster: Kehrwoche im Haus, Wechsel jeden Montag",
          head: ["Woche", "Wohnung", "Erledigt am"],
          rows: [
            ["Woche 1", "Erdgeschoss", "Datum eintragen"],
            ["Woche 2", "1. Stock", "Datum eintragen"],
            ["Woche 3", "2. Stock", "Datum eintragen"],
            ["Woche 4", "Dachgeschoss", "Datum eintragen"],
          ],
        },
        {
          kind: "text",
          text: "Diese Aufgaben können unter der Tabelle stehen:",
        },
        {
          kind: "liste",
          items: [
            "Treppe und Podeste kehren und feucht wischen",
            "Handlauf abwischen",
            "Eingang und Kellergang kehren",
            "Gehweg kehren, wenn das vereinbart ist",
          ],
        },
        {
          kind: "text",
          text: "Dazu passt ein Satz: „Wer nicht kann, tauscht und trägt den Tausch hier ein.“ Steht eine Wohnung leer, klären Sie vorher, wer diese Woche übernimmt. Der Plan ersetzt keine Regel im Mietvertrag.",
        },
      ],
    },
    {
      id: "abgeben",
      title: "So geben Sie die Kehrwoche ab",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Wer die Kehrwoche an eine Firma abgeben will, prüft zuerst die Verträge und holt dann ein Angebot ein. Nennen Sie dabei:",
        },
        {
          kind: "liste",
          items: [
            "Adresse, Zahl der Etagen und Zahl der Wohnungen",
            "Gewünschter Abstand, zum Beispiel jede Woche",
            "Extras wie Keller, Fenster oder Gehweg",
          ],
        },
        {
          kind: "text",
          text: "Saubermatik Reinigungsservice sieht sich das Haus an und macht ein schriftliches Angebot. Beides ist kostenlos und unverbindlich.",
        },
        {
          kind: "links",
          items: [{ href: "/leistungen/treppenhausreinigung", title: "Treppenhausreinigung", line: "Plan, Ablauf und Nachweis bei uns." }],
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
            { href: "https://www.fachanwalt.de/magazin/mietrecht/treppenhausreinigung", title: "fachanwalt.de: Treppenhausreinigung, mit Landgericht Hanau, 2 S 87/21" },
            { href: "https://www.haufe.de/id/beitrag/reinigungspflicht-des-mieters-HI625818.html", title: "Haufe: Reinigungspflicht des Mieters" },
            {
              href: "https://www.immobilienscout24.de/wissen/vermieten/news-urteil-vorsicht-beim-erstmaligen-beauftragen-einer-reinigungsfirma.html",
              title: "ImmoScout24: Amtsgericht Neubrandenburg, 103 C 432/21",
            },
            {
              href: "https://haufe.de/recht/deutsches-anwalt-office-premium/weg-kann-sog-taetige-mithilfe-hier-kehrwoche-beschliessen_idesk_PI17574_HI2528861.html",
              title: "Haufe: Landgericht Stuttgart zur Kehrwoche in der WEG, 2 S 43/09",
            },
            {
              href: "https://www.rechtslupe.de/zivilrecht/raeum-und-streupflichten-der-wohnungseigentuemer-341637",
              title: "Rechtslupe: Bundesgerichtshof, 9. März 2012, V ZR 161/11",
            },
            {
              href: "https://www.haufe.de/id/beitrag/hausordnung-im-wohnungseigentum-63-taetige-mithilfe-HI15409207.html",
              title: "Haufe: Tätige Mithilfe im Wohnungseigentum",
            },
            RAEUMREGELN.messstetten.quelle,
            RAEUMREGELN.hechingen.quelle,
            { href: RAEUMREGELN.spaichingen.quelle.href, title: "Stadt Spaichingen: Streupflichtsatzung von 1990 (PDF)" },
            { href: "https://www.tuebingen.de/verwaltung/uploads/streupflichtsatzung.pdf", title: "Stadt Tübingen: Streupflichtsatzung (PDF)" },
            {
              href: "https://www.balingen.de/site/Balingen-2020/get/documents_E1719002241/balingen/Balingen_Objekte/Stadtrecht/Internet-1-2-Streupflichtsatzung.pdf",
              title: "Stadt Balingen: Streupflicht-Satzung (PDF)",
            },
            RAEUMREGELN.tuttlingen.quelle,
          ],
          zusatz: "Das ist eine Übersicht und keine Rechtsberatung.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Was gilt, wenn ich krank oder im Urlaub bin?",
      answer:
        "Kümmern Sie sich um Ersatz, soweit das zumutbar ist. Am einfachsten ist ein Tausch mit einem Nachbarn. Können Sie auf Dauer nicht mehr putzen, sprechen Sie mit dem Vermieter, zum Beispiel über eine Vertretung.",
    },
    {
      question: "Welchen Teil der Treppe muss ich putzen?",
      answer: "Müssen Sie laut Vertrag putzen und steht dort nichts Genaueres, ist es die Treppe vom Stockwerk darunter bis zu Ihrer Wohnung.",
    },
    {
      question: "Muss der Mieter im Erdgeschoss alles allein machen?",
      answer:
        "In der Regel nicht. Die Arbeit ist gleichmäßig auf die Mieter zu verteilen. Ausnahmen kann es geben, wenn ein Geschäft oder eine Praxis im Haus viel Schmutz bringt.",
    },
  ],
  related: {
    title: "Weiterlesen",
    items: [
      { href: "/wissen/kosten-treppenhausreinigung", title: "Ratgeber: Kosten der Treppenhausreinigung", line: "Was den Preis bestimmt und was die Steuer senkt." },
      { href: "/wissen/reinigungsangebote-vergleichen", title: "Ratgeber: Angebote vergleichen", line: "Mit Muster für ein Treppenhaus." },
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Alles rund ums Haus von einem Betrieb." },
    ],
  },
  cta: {
    title: "Möchten Sie die Kehrwoche abgeben?",
    text: "Schreiben Sie uns, wie viele Etagen und Wohnungen Ihr Haus hat. Besichtigung und Angebot sind kostenlos und unverbindlich.",
  },
  updatedAt: "2027-01-01",
};
