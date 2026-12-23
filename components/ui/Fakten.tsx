import type { ReactNode } from "react";

export type Fakt = { term: string; text: ReactNode };

/** Kurze, überprüfbare Angaben als Liste: links das Stichwort, rechts die Angabe. */
export function Fakten({ items, className = "" }: { items: readonly Fakt[]; className?: string }) {
  return (
    <dl className={`border-t border-tinte ${className}`}>
      {items.map((item) => (
        <div key={item.term} className="grid gap-x-6 gap-y-1 border-b border-linie py-4 sm:grid-cols-[minmax(9rem,2fr)_5fr]">
          <dt className="font-semibold">{item.term}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
