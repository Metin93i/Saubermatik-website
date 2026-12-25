import { versandProblem } from "@/lib/anfrage/versand";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Kommen Anfragen im Büro an? 200 heißt ja, 503 heißt: bitte nachsehen.
 * Für ops/deploy.sh und für einen Überwachungsdienst. Keine Namen, keine Nummern, keine Zahlen.
 */
export async function GET() {
  const problem = await versandProblem();
  return Response.json(problem ? { ok: false, problem } : { ok: true }, { status: problem ? 503 : 200, headers: { "Cache-Control": "no-store" } });
}
