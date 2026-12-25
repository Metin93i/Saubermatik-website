/**
 * Was gerade in den Formularen steht und wie weit das Senden ist.
 * Liegt neben den Formularen, damit es einen Seitenwechsel übersteht. Nur im Arbeitsspeicher dieses Tabs, nie auf dem Gerät.
 */

/** `angekommen`: Die Nachricht ist beim Betrieb, gleich kommt die Dankeseite. */
export type Stand = Readonly<{ sendet: boolean; meldung: string; angekommen?: boolean }>;
export const RUHE: Stand = { sendet: false, meldung: "" };

const staende = new Map<string, Stand>();
const hoerer = new Set<(id: string) => void>();
/** In diesen Formularen steht etwas, das noch nicht angekommen ist. Dazu die Adresse, unter der es eingetragen wurde. */
const beruehrt = new Map<string, string>();

export const liesStand = (id: string): Stand => staende.get(id) ?? RUHE;

export function setzeStand(id: string, stand: Stand) {
  staende.set(id, stand);
  hoerer.forEach((h) => h(id));
}

export function beobachteStand(h: (id: string) => void) {
  hoerer.add(h);
  return () => {
    hoerer.delete(h);
  };
}

/** Seite, Vorauswahl und Schritt. */
export const dieseAdresse = () => window.location.href.slice(window.location.origin.length);

export const merkeEingabe = (id: string) => void beruehrt.set(id, dieseAdresse());
/** Ohne Kennung: Steht in irgendeinem Formular etwas, das beim Neuladen verloren ginge? */
export const hatEingaben = (id?: string) => (id === undefined ? beruehrt.size > 0 : beruehrt.has(id));

/** Der Weg von dieser Seite zurück zu einem angefangenen Formular. Leer, wenn es auf keiner anderen Seite eines gibt. */
export function wegZumFormular(seite: string): string {
  return [...beruehrt.values()].findLast((adresse) => adresse.split(/[?#]/)[0] !== seite) ?? "";
}

/** Das Formular beginnt von vorn. */
export function vergissStand(id: string) {
  staende.delete(id);
  beruehrt.delete(id);
}
