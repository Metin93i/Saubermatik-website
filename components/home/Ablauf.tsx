import "./ablauf.css";

const SCHRITTE = [
  {
    title: "Anfrage",
    text: "Sie schreiben oder rufen an. Eine Antwort bekommen Sie in der Regel innerhalb eines Werktags.",
  },
  {
    title: "Besichtigung",
    text: "Wir sehen uns das Objekt gemeinsam an und klären, was gebraucht wird. Das ist kostenlos.",
  },
  {
    title: "Angebot und Start",
    text: "Sie bekommen ein schriftliches Angebot. Passt es für Sie, vereinbaren wir den ersten Termin.",
  },
];

/** Drei Schritte bis zum Start. Die Linie zieht sich beim Scrollen von Schritt zu Schritt. */
export function Ablauf() {
  return (
    <section className="abschnitt bg-weiss" aria-labelledby="ablauf">
      <div className="wrap">
        <h2 id="ablauf" className="max-w-[16em]">
          In drei Schritten zum sauberen Objekt
        </h2>
        <ol className="ablauf">
          {SCHRITTE.map((s, i) => (
            <li key={s.title}>
              <span aria-hidden className="ablauf__zahl">
                {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
