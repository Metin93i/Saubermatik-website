/**
 * Begrenzt, wie viele 3D-Modelle gleichzeitig laufen.
 * Jede laufende Canvas kostet Grafikspeicher. Alle anderen Modelle zeigen ihr Standbild.
 */

const active = new Set<string>();
const queue: { key: string; grant: () => void }[] = [];

/** Bittet um einen Platz. `grant` wird gerufen, sobald das Modell laufen darf. */
export function requestSlot(key: string, limit: number, grant: () => void, force = false) {
  if (active.has(key)) {
    grant();
    return;
  }
  if (force || active.size < limit) {
    active.add(key);
    grant();
    return;
  }
  if (!queue.some((q) => q.key === key)) queue.push({ key, grant });
}

/** Gibt den Platz frei. Das nächste wartende Modell rückt nach. */
export function releaseSlot(key: string, limit: number) {
  const waiting = queue.findIndex((q) => q.key === key);
  if (waiting >= 0) queue.splice(waiting, 1);
  if (!active.delete(key)) return;
  while (active.size < limit && queue.length > 0) {
    const next = queue.shift();
    if (!next) break;
    active.add(next.key);
    next.grant();
  }
}
