import type { ReactNode } from "react";
import { Direktfrage } from "@/components/ui/Direkt";
import { Satz, fest } from "@/components/ui/Satz";
import type { FaqItem } from "@/lib/seo/jsonld";

/**
 * Fragen und Antworten. Die Antworten stehen immer im HTML, auch wenn sie eingeklappt sind.
 * Dieselben Einträge gehen in die strukturierten Daten der Seite.
 */
export function Fragen({
  title = "Häufige Fragen",
  items,
  intro = <Direktfrage />,
  weiss = false,
}: {
  title?: string;
  items: readonly FaqItem[];
  intro?: ReactNode;
  weiss?: boolean;
}) {
  return (
    <section className={`abschnitt ${weiss ? "bg-weiss" : ""}`} aria-labelledby="fragen">
      <div className="wrap grid gap-x-6 gap-y-8 lg:grid-cols-12">
        <div className="lg:sticky lg:top-[calc(var(--kopf)+2rem)] lg:col-span-5 lg:self-start lg:pr-10">
          <h2 id="fragen">{title}</h2>
          {intro ? <div className="mt-4 text-grau">{intro}</div> : null}
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          {items.map((item) => (
            <details key={item.question} className="frage">
              <summary>
                <h3 className="text-[length:inherit]">{fest(item.question)}</h3>
              </summary>
              <div>
                <p>
                  <Satz>{item.answer}</Satz>
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
