import type { GuideContent } from "@/content/types";

export const raffstoreReinigen: GuideContent = {
  slug: "raffstore-reinigen",
  path: "/wissen/raffstore-reinigen",
  line: "Anleitung, Abstände und was die Hersteller verbieten.",
  meta: {
    title: "Raffstore reinigen: Anleitung und Abstände",
    description:
      "Raffstore und Außenjalousie richtig reinigen: Schritt für Schritt, wie oft und womit. Mit den Angaben von ROMA, WAREMA, Schlotterer, HELLA und Griesser.",
  },
  crumb: "Raffstore reinigen",
  h1: "Raffstore reinigen: So geht es richtig",
  lead:
    "Raffstores reinigt man mit Wasser, einem weichen Tuch oder einer weichen Bürste und wenig Druck. Man arbeitet von oben nach unten, eine Lamelle nach der anderen. Die Hersteller empfehlen das mindestens einmal im Jahr, manche zweimal. Hochdruckreiniger, Dampf und scharfe Mittel schaden der Anlage.",
  bild: { scene: "raffstore" },
  sections: [
    {
      id: "anleitung",
      title: "Raffstore selbst reinigen: Schritt für Schritt",
      layout: "breit",
      blocks: [
        {
          kind: "text",
          text: "Das klappt, wenn Sie sicher vom Boden aus herankommen. Suchen Sie sich einen trockenen, bewölkten Tag. In der prallen Sonne trocknet das Wasser zu schnell und hinterlässt Flecken.",
        },
        {
          kind: "schritte",
          items: [
            { title: "Herunterfahren", text: "Fahren Sie den Raffstore ganz herunter. Stellen Sie die Lamellen waagerecht. So kommen Sie an beide Seiten." },
            { title: "Strom aus", text: "Schalten Sie die Automatik aus und unterbrechen Sie den Strom. Sonst kann die Anlage von selbst losfahren." },
            { title: "Groben Schmutz lösen", text: "Nehmen Sie eine weiche Bürste oder einen schwachen Wasserstrahl. Halten Sie Wasser von Motor, Kabeln und Oberschiene fern. Die Führungsschienen reinigen Sie am besten trocken. ROMA schreibt das so vor." },
            { title: "Lamellen wischen", text: "Wischen Sie jede Lamelle einzeln mit einem weichen, feuchten Tuch. Bei Bedarf hilft ein mildes, stark verdünntes Mittel. Drücken Sie nicht fest, sonst knickt die Lamelle. Vorsicht: Die Kanten flacher Lamellen sind scharf. Streichen Sie nicht darüber und greifen Sie nicht zwischen den Lamellen hindurch." },
            { title: "Klar nachspülen", text: "Spülen Sie mit klarem Wasser nach, bevor der gelöste Schmutz antrocknet. Kalkarmes Wasser ist am besten." },
            { title: "Trocknen und prüfen", text: "Schalten Sie den Strom wieder ein. Öffnen und schließen Sie die Lamellen, damit das Wasser abläuft. Fahren Sie die Anlage einmal unter Aufsicht hoch und herunter. Zum Schluss schalten Sie die Automatik wieder ein." },
          ],
        },
      ],
    },
    {
      id: "wie-oft",
      title: "Wie oft? Das empfehlen die Hersteller",
      blocks: [
        {
          kind: "tabelle",
          caption: "Empfohlene Abstände für die Reinigung von Raffstores",
          head: ["Hersteller", "Empfehlung", "Öfter nötig"],
          rows: [
            ["ROMA", "Spätestens einmal im Jahr, auch die seitlichen Führungen. Im eigenen Ratgeber nennt ROMA mindestens zweimal.", "Nahe an Industrie oder Bahnstrecken"],
            ["WAREMA", "Mindestens einmal im Jahr", "Nahe an Industrie oder stark befahrenen Straßen"],
            ["Schlotterer", "Mindestens zweimal im Jahr, Lamellen und Führungen", "Nahe an viel befahrenen Straßen, Bahnstrecken oder Industrie"],
            ["Griesser", "Allgemein meist einmal im Jahr, am besten im Frühling. Eine Anleitung für Lamellen nennt mehrmals im Jahr.", "Zweimal unter Bäumen, an Hauptstraßen und auf der Wetterseite"],
          ],
        },
        {
          kind: "text",
          text: "Es zählt immer die Anleitung zu Ihrer Anlage. Haben Sie keine mehr, sind ein bis zwei Reinigungen im Jahr ein guter Anfang.",
        },
      ],
    },
    {
      id: "verboten",
      title: "Was erlaubt ist und was schadet",
      blocks: [
        {
          kind: "umfang",
          ja: {
            title: "Das ist in Ordnung",
            items: [
              "Mikrofasertuch, weicher Schwamm oder weiche Bürste",
              "Klares, möglichst kalkarmes Wasser",
              "Ein mildes Mittel, stark verdünnt",
              "Ein schwacher Wasserstrahl für groben Schmutz",
            ],
          },
          nein: {
            title: "Das schadet",
            items: [
              "Hochdruckreiniger und Dampfstrahler",
              "Scheuermittel und Scheuerschwamm",
              "Alkohol, Spiritus, Benzin, Aceton und chlorhaltige Mittel",
              "Wasser in Motor, Kabeln oder Oberschiene",
              "Öl oder Fett in den Führungsschienen",
            ],
          },
        },
        {
          kind: "text",
          text: "ROMA, WAREMA, HELLA, Schlotterer und der Bundesverband Rollladen und Sonnenschutz sind sich beim Hochdruckreiniger einig: Er gehört nicht an den Raffstore. Der Strahl kann Lamellen verbiegen, Bänder beschädigen und die Oberfläche angreifen.",
        },
      ],
    },
    {
      id: "warum",
      title: "Reinigung ist mehr als Optik",
      blocks: [
        {
          kind: "text",
          text: [
            "Beim Fahren reiben Lamellen und Bänder aneinander. Staub und Ruß verstärken diesen Abrieb deutlich. So steht es in einer gemeinsamen Richtlinie der Hersteller. Bleibt der Schmutz liegen, kann der Raffstore laut ROMA mit der Zeit auch schlechter schließen.",
            "Eine Reinigung ersetzt aber keine Wartung. WAREMA schreibt vor, dass eine Fachkraft die Anlage mindestens einmal im Jahr wartet. Ein gerissenes Band tauscht immer ein Fachbetrieb für Sonnenschutz.",
          ],
        },
      ],
    },
    {
      id: "winter",
      title: "Raffstores im Winter",
      blocks: [
        {
          kind: "liste",
          items: [
            "Reinigen Sie im Herbst bei milden Temperaturen. Vor dem ersten Frost muss alles trocken sein.",
            "Schalten Sie die Automatik bei Frost aus. ROMA nennt dafür 4 Grad als Grenze.",
            "Bewegen Sie einen angefrorenen Raffstore nicht.",
            "Lassen Sie Eis von selbst tauen. Werkzeug, Salz und heißes Wasser können Lamellen und Technik beschädigen.",
          ],
        },
      ],
    },
    {
      id: "firma",
      title: "Wann sich eine Firma lohnt",
      blocks: [
        {
          kind: "text",
          text: [
            "Bei zwei Raffstores im Erdgeschoss brauchen Sie keine Firma. Anders ist es bei vielen Raffstores, in oberen Stockwerken oder bei Schmutz aus mehreren Jahren.",
            "Saubermatik reinigt die Lamellen mit weichen Bürsten und entmineralisiertem Wasser. Hochdruck nutzen wir nicht. Vorher sehen wir uns Lamellen, Bänder und Führungen auf sichtbare Schäden an.",
          ],
        },
        {
          kind: "links",
          items: [
            { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstore reinigen lassen", line: "Ablauf, Preisfaktoren und Antworten auf häufige Fragen." },
            { href: "/wissen/reinwasser-verfahren", title: "Ratgeber: Reinwasser", line: "Warum Wasser ohne Kalk keine Flecken macht." },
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
            { href: "https://www.roma.de/media/file/qRyxrBVhpN/32685b2f/5001330_BPA_Raffstoren_A5_DE_09-25.pdf", title: "ROMA: Bedienungs- und Pflegeanleitung Raffstoren (PDF)" },
            { href: "https://www.roma.de/blog/raffstorelamellen-reinigen", title: "ROMA: Raffstorelamellen reinigen" },
            { href: "https://www.schroeder-hesel.de/wp-content/uploads/2026/01/warema_816295_alhb_de_v17.pdf", title: "WAREMA: Bedienungs- und Wartungsanleitung Raffstoren (PDF, beim Fachhändler)" },
            { href: "https://www.schlotterer.com/downloads/Service/Bedienungs-%20und%20Wartungsanleitungen/DE/8100001-BW-AT-Bedienung-Wartung-CE-VORO-RAFF-ZiP.pdf", title: "Schlotterer: Bedienungs- und Wartungsanleitung (PDF)" },
            { href: "https://www.schreinerei-schweitzer.de/cms/upload/mod_texte/hella-bedienungs--und-pflegehinweise-raffstores-und-aussenjalousien.pdf", title: "HELLA: Bedienungs- und Pflegehinweise (PDF, beim Fachhändler)" },
            { href: "https://www.griesser.com/ch/de/go/sonnenstoren-richtig-reinigen/", title: "Griesser: Sonnenstoren richtig reinigen" },
            { href: "https://www.griesser.com/ch/wp-content/uploads/2026/03/Bedienungsanleitung_Solomatic-II.pdf", title: "Griesser: Bedienungsanleitung Solomatic II (PDF)" },
            { href: "https://rollladen-sonnenschutz.de/ratgeber/rolllaeden-und-markisen-reinigen/", title: "Bundesverband Rollladen und Sonnenschutz: Reinigen" },
            { href: "https://ivrsa.de/wp-content/uploads/VRSA_Raffstoren_22124.pdf", title: "IVRSA: Richtlinie Raffstoren und Außenjalousien (PDF)" },
          ],
          zusatz: "Wir gehören zu keinem dieser Hersteller. Für Ihre Anlage gilt immer die eigene Anleitung.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Darf ich Raffstores mit dem Hochdruckreiniger säubern?",
      answer: "Nein. ROMA, WAREMA, HELLA und Schlotterer verbieten es in ihren Anleitungen. Der Strahl kann Lamellen verbiegen und Bänder beschädigen.",
    },
    {
      question: "Welches Reinigungsmittel ist für Raffstores geeignet?",
      answer: "Oft reicht klares Wasser. Bei festem Schmutz nehmen Sie ein mildes, neutrales Mittel und verdünnen es stark. Danach spülen Sie gut mit klarem Wasser nach.",
    },
    {
      question: "Wie vermeide ich Kalkflecken auf den Lamellen?",
      answer: "Nehmen Sie kalkarmes Wasser und reinigen Sie nicht in der prallen Sonne. Sie können die Lamellen auch mit einem Mikrofasertuch trocken reiben.",
    },
    {
      question: "Soll ich die Führungsschienen ölen?",
      answer: "Nicht ohne Blick in die Anleitung. ROMA verbietet jedes Schmieren. Schlotterer erlaubt Silikonspray, aber kein Öl und kein Fett.",
    },
  ],
  related: {
    title: "Weiterlesen",
    items: [
      { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstore- und Lamellenreinigung", line: "Unsere Leistung im Überblick." },
      { href: "/leistungen/fenster-glasreinigung", title: "Fenster- und Glasreinigung", line: "Am besten am selben Termin." },
      { href: "/wissen/reinigungsangebote-vergleichen", title: "Ratgeber: Angebote vergleichen", line: "Worauf Sie außer dem Preis achten sollten." },
    ],
  },
  cta: { title: "Zu hoch oder zu viele?", text: "Schreiben Sie uns Anzahl und Stockwerk. Besichtigung und Angebot sind kostenlos und unverbindlich.", photo: "raffstoreEinsatz" },
  updatedAt: "2026-12-27",
};
