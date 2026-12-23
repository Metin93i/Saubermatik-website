import type { CSSProperties } from "react";
import type { Schritt } from "@/content/types";
import { Satz } from "@/components/ui/Satz";
import "./schritte.css";

/**
 * Nummerierte Schritte mit einer Linie, die sich beim Scrollen aufzieht.
 * `breit`: am Schreibtisch nebeneinander, sonst untereinander.
 * Der letzte Schritt ist orange: Dort beginnt oder endet die Arbeit.
 */
export function Schritte({ items, breit = false, className = "" }: { items: readonly Schritt[]; breit?: boolean; className?: string }) {
  return (
    <ol className={`schritte ${breit ? "schritte--breit" : ""} ${className}`} style={{ "--n": items.length } as CSSProperties}>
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
