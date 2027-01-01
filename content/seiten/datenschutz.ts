import type { Abschnitt } from "@/content/types";
import { AUFBEWAHRUNG_TAGE, MAX_DATEIEN } from "@/lib/anfrage/felder";
import { SITE_EMAIL, SITE_LEGAL_NAME, SITE_OFFICE, SITE_OWNER } from "@/lib/config/site";
import { getBusinessPhone } from "@/lib/phone";

/**
 * Beschreibt genau das, was die Website tut. Ändert sich die Verarbeitung, ändern sich Text und Datum mit.
 * Betroffen sind vor allem lib/anfrage, app/api/lead, components/anfrage und components/three/SceneFrame.tsx.
 */
const phone = getBusinessPhone();

export const DATENSCHUTZ = {
  path: "/datenschutz",
  meta: {
    title: "Datenschutzerklärung",
    description: "Welche Daten diese Website verarbeitet und warum. Ohne Cookies, ohne Statistik-Dienste, mit Schriften und Bildern vom eigenen Server.",
  },
  crumb: "Datenschutz",
  h1: "Datenschutzerklärung",
  lead: "Hier steht, welche Daten wir verarbeiten, wenn Sie diese Website besuchen oder uns schreiben. Kurz gesagt: Wir setzen keine Cookies und nutzen keine Statistik-Dienste. Ihre Angaben verwenden wir, um Ihnen zu antworten.",
  updatedAt: "2027-01-01",
} as const;

export const DATENSCHUTZ_ABSCHNITTE: readonly Abschnitt[] = [
  {
    id: "verantwortlicher",
    title: "Wer ist verantwortlich?",
    blocks: [
      { kind: "text", text: "Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:" },
      {
        kind: "angaben",
        items: [
          { term: "Unternehmen", text: `${SITE_LEGAL_NAME}, Inhaber ${SITE_OWNER}` },
          { term: "Anschrift", text: `${SITE_OFFICE.streetAddress}, ${SITE_OFFICE.postalCode} ${SITE_OFFICE.locality}` },
          { term: "Telefon", text: `[${phone.display}](${phone.telHref})` },
          { term: "E-Mail", text: `[${SITE_EMAIL}](mailto:${SITE_EMAIL})` },
        ],
      },
    ],
  },
  {
    id: "server",
    title: "Server und Protokolle",
    blocks: [
      {
        kind: "text",
        text: "Die Website läuft auf einem Server in Düsseldorf. Ihn stellt uns die Hostinger-Unternehmensgruppe bereit (Hostinger International Ltd.). Mit Hostinger besteht ein Vertrag zur Auftragsverarbeitung.",
      },
      { kind: "text", text: "Bei jedem Aufruf schreibt der Server technische Daten in ein Protokoll:" },
      {
        kind: "liste",
        items: ["IP-Adresse", "Datum und Uhrzeit", "aufgerufene Seite", "Seite, von der Sie kommen", "Browser und Betriebssystem"],
      },
      {
        kind: "text",
        text: [
          "Wir brauchen diese Daten, damit die Website sicher und stabil läuft. Wir verbinden sie nicht mit anderen Daten. Der Server löscht die Protokolle automatisch, in der Regel nach 14 Tagen.",
          "Alle Daten werden verschlüsselt übertragen. Das erkennen Sie an „https“ in der Adresszeile.",
          "Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren Betrieb (Art. 6 Abs. 1 lit. f DSGVO).",
        ],
      },
    ],
  },
  {
    id: "anfrage",
    title: "Anfrage und Rückruf",
    blocks: [
      {
        kind: "text",
        text: [
          "Im Formular können Sie ein Angebot anfragen oder um einen Rückruf bitten. Wir verarbeiten die Angaben, die Sie dort eintragen. Dazu gehören Leistung, Art des Gebäudes, Straße, Ort, Name, Kontaktdaten und Ihre Nachricht. Mit der Anfrage speichern wir auch, von welcher Seite unserer Website aus Sie das Formular geöffnet haben.",
          "Freiwillige Felder sind so gekennzeichnet. Alle anderen Angaben brauchen wir, um zu antworten.",
          "Ihre Anfrage bekommt eine Nummer. Wir speichern sie auf unserem Server und schicken sie per E-Mail an unser Büro. Haben Sie eine E-Mail-Adresse angegeben, bekommen Sie in der Regel eine Bestätigung.",
          `Auf dem Server löschen wir Ihre Anfrage nach ${AUFBEWAHRUNG_TAGE} Tagen automatisch. Die E-Mail löschen wir, wenn Ihr Anliegen erledigt ist. Wird daraus ein Auftrag, gelten die gesetzlichen Fristen. Sie stehen im Abschnitt [Wie lange speichern wir?](#speicherdauer)`,
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um einen Vertrag oder ein Angebot geht. In anderen Fällen ist es unser berechtigtes Interesse, Anfragen zu beantworten (Art. 6 Abs. 1 lit. f DSGVO).",
        ],
      },
    ],
  },
  {
    id: "fotos",
    title: "Fotos und Dateien",
    blocks: [
      {
        kind: "text",
        text: [
          `Sie können bis zu ${MAX_DATEIEN} Fotos oder PDF anhängen. Das ist freiwillig. Bitte achten Sie darauf, dass keine Personen und keine Kennzeichen zu sehen sind.`,
          "Ihr Browser verkleinert Fotos, bevor er sie sendet. Dabei fallen Angaben zum Aufnahmeort weg. Läuft in Ihrem Browser kein JavaScript, kommt das Original bei uns an.",
          "Die Dateien speichern und löschen wir zusammen mit Ihrer Anfrage.",
        ],
      },
    ],
  },
  {
    id: "herkunft",
    title: "Freiwillige Frage nach dem Absenden",
    blocks: [
      {
        kind: "text",
        text: "Nach dem Absenden fragen wir, wie Sie auf uns gekommen sind. Sie müssen nicht antworten. Ihre Antwort speichern wir bei der Anfrage und schicken sie per E-Mail an unser Büro. So sehen wir, wo man uns findet. Rechtsgrundlage ist dieses berechtigte Interesse (Art. 6 Abs. 1 lit. f DSGVO).",
      },
    ],
  },
  {
    id: "versand",
    title: "Versand der E-Mails",
    blocks: [
      {
        kind: "text",
        text: [
          "Anfragen, Bestätigungen und angehängte Dateien verschickt für uns ein Dienst. Dabei werden Ihre Daten auch in den USA verarbeitet.",
          "Der Dienst heißt Resend. Anbieter ist die Plus Five Five, Inc. (USA). Sie arbeitet als Auftragsverarbeiter für uns. Resend ist unter dem EU-U.S. Data Privacy Framework zertifiziert. Grundlage für die Übermittlung ist der Angemessenheitsbeschluss der EU-Kommission vom 10. Juli 2023. Zusätzlich gelten die EU-Standardvertragsklauseln aus dem Auftragsverarbeitungsvertrag. Eine Kopie bekommen Sie auf Anfrage von uns.",
        ],
      },
    ],
  },
  {
    id: "missbrauch",
    title: "Schutz vor Missbrauch",
    blocks: [
      {
        kind: "text",
        text: [
          "Im Formular gibt es ein Feld, das nur automatische Programme sehen. Wir messen auch, wie lange das Ausfüllen dauert, und zählen Links im Text. Auffällige Nachrichten markieren wir. Danach sieht sie sich ein Mensch an.",
          "Der Server zählt außerdem für kurze Zeit, wie oft eine IP-Adresse das Formular absendet. Diese Zählung steht nur im Arbeitsspeicher und gilt nur zehn Minuten. Hängen Sie Fotos an, merkt er sich die IP-Adresse und die Größe der Dateien bis zu 24 Stunden, ebenfalls nur im Arbeitsspeicher. Wir zählen auch, wie oft am Tag eine Anfrage mit derselben E-Mail-Adresse kommt. Ein fremder Dienst ist nicht beteiligt.",
          "Rechtsgrundlage ist unser berechtigtes Interesse am Schutz vor Werbung und Angriffen (Art. 6 Abs. 1 lit. f DSGVO).",
        ],
      },
    ],
  },
  {
    id: "kontakt",
    title: "Telefon und E-Mail",
    blocks: [
      {
        kind: "text",
        text: [
          "Wenn Sie anrufen oder uns eine E-Mail schreiben, verwenden wir Ihre Angaben für Ihr Anliegen. Wir löschen sie, wenn wir sie nicht mehr brauchen und keine gesetzliche Frist entgegensteht.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO oder unser berechtigtes Interesse, Ihnen zu antworten (Art. 6 Abs. 1 lit. f DSGVO).",
        ],
      },
    ],
  },
  {
    id: "whatsapp",
    title: "WhatsApp",
    blocks: [
      {
        kind: "text",
        text: [
          "Sie können uns auch über WhatsApp schreiben. Das ist freiwillig. Auf unserer Website steht nur ein Link. Daten gehen erst an WhatsApp, wenn Sie ihn öffnen. Wählen Sie im Formular WhatsApp als Antwortweg, schreiben wir Ihnen dort unter Ihrer Nummer.",
          "WhatsApp gehört zu Meta. Anbieter in der EU ist die WhatsApp Ireland Limited. Daten können auch außerhalb der EU verarbeitet werden, zum Beispiel in den USA. Dort gelten die Datenschutzregeln von WhatsApp.",
          "Wir verwenden Ihre Nummer, Ihren Namen und Ihre Nachricht, um Ihnen zu antworten (Art. 6 Abs. 1 lit. b und f DSGVO). Telefon, E-Mail und Formular stehen Ihnen genauso offen.",
        ],
      },
    ],
  },
  {
    id: "bewerbung",
    title: "Bewerbungen",
    blocks: [
      {
        kind: "text",
        text: [
          "Wenn Sie sich über unser Formular bewerben, verarbeiten wir Name, Telefonnummer, E-Mail-Adresse und Ihre Nachricht. Wir nutzen sie nur für die Entscheidung über Ihre Bewerbung. Gespeichert und verschickt wird sie wie eine Anfrage.",
          "Stellen wir Sie nicht ein, löschen wir Ihre Daten spätestens sechs Monate nach der Entscheidung.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO in Verbindung mit § 26 BDSG.",
        ],
      },
    ],
  },
  {
    id: "speicher",
    title: "Cookies und Speicher im Browser",
    blocks: [
      {
        kind: "text",
        text: [
          "Diese Website setzt keine Cookies.",
          "Auf einigen Seiten bewegt sich ein Modell. Wenn Sie es anhalten, merkt sich Ihr Browser das unter dem Namen „sm-3d-pause“. Der Eintrag bleibt auf Ihrem Gerät und verschwindet, wenn Sie den Tab schließen. Das ist nötig, damit Ihre Einstellung gilt (§ 25 Abs. 2 Nr. 2 TDDDG).",
          "Wenn Sie ein Formular anfangen und kurz auf eine andere Seite gehen, bleiben Ihre Eingaben erhalten. Sie stehen nur im Arbeitsspeicher des offenen Tabs. Wenn Sie die Seite neu laden oder den Tab schließen, sind sie weg.",
        ],
      },
    ],
  },
  {
    id: "modell",
    title: "Bewegtes Modell",
    blocks: [
      {
        kind: "text",
        text: "Das Modell zeichnet Ihr Browser selbst. Vorher prüft er, ob Ihr Gerät dafür geeignet ist und ob Sie weniger Bewegung oder weniger Daten eingestellt haben. Beim Start misst er, ob das Modell flüssig läuft. Sonst sehen Sie ein Standbild. Das Ergebnis bleibt auf Ihrem Gerät. An uns wird nichts übertragen.",
      },
    ],
  },
  {
    id: "medien",
    title: "Schriften, Bilder und Karte",
    blocks: [
      {
        kind: "text",
        text: "Schriften, Bilder und Modelle kommen von unserem eigenen Server. Die Karte haben wir selbst gezeichnet. Beim Besuch der Website baut Ihr Browser dafür keine Verbindung zu Google oder anderen Anbietern auf. Es gibt Links zu Google Maps, zu unseren Bewertungen bei Google und zu Instagram. Erst wenn Sie einen öffnen, gehen Daten an den Anbieter. Bei Google Maps und den Bewertungen ist das Google, bei Instagram ist es Meta.",
      },
    ],
  },
  {
    id: "statistik",
    title: "Statistik und Werbung",
    blocks: [
      {
        kind: "text",
        text: "Wir nutzen keine Analyse-Dienste und keine Werkzeuge für Werbung. Sollte sich das ändern, steht es vorher hier. Wenn Ihre Einwilligung nötig ist, fragen wir Sie.",
      },
    ],
  },
  {
    id: "portal",
    title: "Kundenportal und andere Websites",
    blocks: [
      {
        kind: "text",
        text: "Diese Erklärung gilt nur für diese Website. Unser Kundenportal SecureOps ist eine eigene Anwendung mit persönlichem Zugang. Auch für andere Websites, auf die wir verlinken, gelten eigene Regeln.",
      },
    ],
  },
  {
    id: "empfaenger",
    title: "Wer bekommt Ihre Daten?",
    blocks: [
      {
        kind: "angaben",
        items: [
          { term: "Hostinger", text: "Betrieb des Servers in Düsseldorf" },
          { term: "Resend", text: "Versand der E-Mails, Verarbeitung auch in den USA" },
          // TODO Inhaber: Bei welchem Anbieter liegt das Postfach? Dann hier den Namen nennen.
          { term: "Anbieter unseres Postfachs", text: "Dort kommen Ihre Anfragen und E-Mails an" },
          { term: "WhatsApp", text: "Nur wenn Sie uns dort schreiben oder im Formular WhatsApp wählen" },
        ],
      },
      { kind: "text", text: "Sonst geben wir Ihre Daten nur weiter, wenn Sie einwilligen, wenn es für Ihren Auftrag nötig ist oder wenn ein Gesetz es verlangt. Wir verkaufen keine Daten." },
    ],
  },
  {
    id: "speicherdauer",
    title: "Wie lange speichern wir?",
    blocks: [
      {
        kind: "angaben",
        items: [
          { term: "Server-Protokolle", text: "In der Regel 14 Tage" },
          { term: "Anfragen auf dem Server", text: `${AUFBEWAHRUNG_TAGE} Tage` },
          { term: "E-Mails zu Anfragen", text: "Bis Ihr Anliegen erledigt ist" },
          { term: "Bewerbungen", text: "Bis sechs Monate nach der Entscheidung" },
          { term: "Geschäftsbriefe", text: "Sechs Jahre, wenn ein Auftrag zustande kommt" },
          { term: "Rechnungen und Belege", text: "Acht Jahre" },
        ],
      },
    ],
  },
  {
    id: "rechte",
    title: "Ihre Rechte",
    blocks: [
      { kind: "text", text: "Sie haben diese Rechte:" },
      {
        kind: "liste",
        items: [
          "Auskunft über Ihre Daten (Art. 15 DSGVO)",
          "Berichtigung falscher Daten (Art. 16 DSGVO)",
          "Löschung (Art. 17 DSGVO)",
          "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
          "Übertragung Ihrer Daten (Art. 20 DSGVO)",
          "Widerruf einer Einwilligung, jederzeit für die Zukunft (Art. 7 Abs. 3 DSGVO)",
        ],
      },
      { kind: "text", text: `Schreiben Sie dafür einfach an [${SITE_EMAIL}](mailto:${SITE_EMAIL}).` },
      {
        kind: "text",
        text: "Sie können sich auch bei einer Datenschutz-Aufsichtsbehörde beschweren. Für uns zuständig ist [der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg](https://www.baden-wuerttemberg.datenschutz.de).",
      },
    ],
  },
  {
    id: "widerspruch",
    title: "Ihr Widerspruchsrecht",
    blocks: [
      {
        kind: "hinweis",
        text: "Verarbeiten wir Ihre Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO, können Sie jederzeit widersprechen. Voraussetzung sind Gründe, die sich aus Ihrer besonderen Situation ergeben. Wir verarbeiten Ihre Daten dann nicht mehr. Ausnahme: Wir weisen zwingende schutzwürdige Gründe nach, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen (Art. 21 DSGVO).",
      },
      { kind: "text", text: `Eine formlose Nachricht an [${SITE_EMAIL}](mailto:${SITE_EMAIL}) genügt.` },
    ],
  },
  {
    id: "pflicht",
    title: "Müssen Sie Daten angeben?",
    blocks: [
      {
        kind: "text",
        text: "Nein. Ohne die Pflichtangaben im Formular können wir Ihre Anfrage aber nicht bearbeiten. Es gibt keine automatische Entscheidung über Sie und kein Profil.",
      },
    ],
  },
];
