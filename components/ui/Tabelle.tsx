import { Satz } from "@/components/ui/Satz";
import "./tabelle.css";

/**
 * Tabelle mit Kopfzeile. Auf dem Handy wird jede Zeile zu einem kleinen Block.
 * Die Rollen stehen im HTML, weil der Umbau per CSS sonst die Bedeutung der Tabelle löscht.
 */
export function Tabelle({ caption, head, rows }: { caption: string; head: readonly string[]; rows: readonly (readonly string[])[] }) {
  // Lange Wörter im Tabellenkopf passen auf dem Handy nicht neben den Text. Dann stehen sie darüber.
  const langerKopf = head.slice(1).some((h) => h.split(/[\s-]/).some((wort) => wort.length > 15));
  return (
    <table role="table" className="tabelle" data-spalten={head.length} data-kopf={langerKopf ? "lang" : undefined}>
      <caption>{caption}</caption>
      <thead role="rowgroup">
        <tr role="row">
          {head.map((h) =>
            h ? (
              <th key={h} role="columnheader" scope="col">
                {h}
              </th>
            ) : (
              <td key="ecke" role="cell" />
            ),
          )}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((row) => (
          <tr key={row[0]} role="row">
            {row.map((cell, i) =>
              i === 0 ? (
                <th key={i} role="rowheader" scope="row">
                  <Satz>{cell}</Satz>
                </th>
              ) : (
                <td key={i} role="cell" data-label={head.length > 2 ? head[i] : undefined}>
                  <Satz>{cell}</Satz>
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
