/**
 * Von welcher Seite aus jemand ein Formular öffnet. So weiß das Büro, worum es geht, und welche Seiten Anfragen bringen.
 * Steht nur im Arbeitsspeicher dieses Tabs und geht erst zusammen mit dem Formular an den Server.
 */
let gelesen = "";

/** Das Formular selbst und die Rechtstexte zählen nicht. Den Datenschutz lesen viele erst, während sie das Formular ausfüllen. */
const zaehlt = (pathname: string) => !/^\/(kontakt|datenschutz|impressum)(\/|$)/.test(pathname);

export function merkeSeite(pathname: string): void {
  if (zaehlt(pathname)) gelesen = pathname;
}

export function seiteVorDemFormular(): string {
  if (gelesen) return gelesen;
  // In einem neuen Tab geöffnet: Der Browser nennt die Seite, auf der der Link stand.
  const { referrer } = document;
  const seite = referrer.startsWith(`${window.location.origin}/`) ? new URL(referrer).pathname : "";
  return zaehlt(seite) ? seite : "";
}
