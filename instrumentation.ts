/** Startet beim Hochfahren des Servers die Wiederholung für fehlgeschlagene Anfrage-Mails. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || process.env.NEXT_PHASE === "phase-production-build") return;
  const { starteWiederholung } = await import("@/lib/anfrage/versand");
  await starteWiederholung();
}
