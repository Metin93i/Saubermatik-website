import type { CSSProperties } from "react";
import type { Schritt } from "@/content/types";
import { Satz } from "@/components/ui/Satz";

/**
 * Nummerierte Schritte mit einer Linie, die sich beim Scrollen aufzieht. Erreicht sie eine Nummer, füllt sich das Feld.
 * `breit`: am Schreibtisch nebeneinander, bei vielen Schritten in zwei Reihen. Sonst untereinander.
 */
export function Schritte({ items, breit = false, gross = false, className = "" }: { items: readonly Schritt[]; breit?: boolean; gross?: boolean; className?: string }) {
  return (
    <ol className={`schritte ${breit ? "schritte--breit" : ""} ${gross ? "schritte--gross" : ""} ${className}`} data-n={items.length} style={{ "--n": items.length } as CSSProperties}>
      {items.map((s, i) => (
        <li key={s.title} style={{ "--i": i } as CSSProperties}>
          <span aria-hidden className="schritte__zahl">
            {i + 1}
          </span>
          <h3>{s.title}</h3>
          <p>
            <Satz>{s.text}</Satz>
          </p>
        </li>
      ))}
    </ol>
  );
}
