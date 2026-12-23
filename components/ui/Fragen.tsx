import type { ReactNode } from "react";
import type { FaqItem } from "@/lib/seo/jsonld";

/**
 * Fragen und Antworten. Die Antworten stehen immer im HTML, auch wenn sie eingeklappt sind.
 * Dieselben Einträge gehen in die strukturierten Daten der Seite.
 */
export function Fragen({ title = "Häufige Fragen", items, intro }: { title?: string; items: readonly FaqItem[]; intro?: ReactNode }) {
  return (
    <section className="abschnitt" aria-labelledby="fragen">
      <div className="wrap grid gap-x-6 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="fragen">{title}</h2>
          {intro ? <div className="mt-4 text-grau">{intro}</div> : null}
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          {items.map((item) => (
            <details key={item.question} className="frage">
              <summary>
                <h3 className="text-[length:inherit]">{item.question}</h3>
              </summary>
              <div>
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
