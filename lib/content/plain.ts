/** Entfernt Link-Zeichen aus Inhalten. Für strukturierte Daten, Beschreibungen und llms.txt. */
export function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");
}

const DATE = new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** „2026-12-23“ wird zu „23. Dezember 2026“. */
export function formatDate(iso: string): string {
  return DATE.format(new Date(`${iso}T00:00:00Z`));
}
