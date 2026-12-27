import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Schritte } from "@/components/ui/Schritte";
import { NACH_DER_ANFRAGE } from "@/content/seiten/kontakt";
import { MAX_DATEIEN, QUELLEN } from "@/lib/anfrage/felder";
import { istNummer } from "@/lib/anfrage/speicher";
import { SITE_HOURS, SITE_OWNER } from "@/lib/config/site";
import { getBusinessPhone, whatsappHref } from "@/lib/phone";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({
  title: "Danke, Ihre Nachricht ist angekommen",
  description: "Ihre Nachricht ist bei Saubermatik angekommen.",
  path: "/kontakt/danke",
  noindex: true,
});

const TEXTE = {
  anfrage: { h1: "Danke, Ihre Nachricht ist da", text: `${SITE_OWNER} meldet sich, meist innerhalb eines Werktags.` },
  rueckruf: { h1: "Danke, wir rufen Sie zurück", text: "In der Regel innerhalb eines Werktags und möglichst dann, wenn es Ihnen passt." },
  bewerbung: { h1: "Danke für Ihre Bewerbung", text: "Wir lesen sie in Ruhe und melden uns dann bei Ihnen." },
} as const;

type Suche = Promise<Record<string, string | string[] | undefined>>;

export default async function DankePage({ searchParams }: { searchParams: Suche }) {
  const suche = await searchParams;
  const nr = typeof suche.nr === "string" && istNummer(suche.nr) ? suche.nr : "";
  const art = suche.art === "rueckruf" || suche.art === "bewerbung" ? suche.art : "anfrage";
  const dateien = Array.from({ length: MAX_DATEIEN }, (_, i) => i + 1).find((n) => suche.dateien === String(n)) ?? 0;
  const t = TEXTE[art];
  const phone = getBusinessPhone();
  return (
    <div className="inhaltsseite">
      <section className="wrap pt-10 pb-16 lg:pt-16 lg:pb-24">
        <svg viewBox="0 0 72 72" className="danke__haken" aria-hidden="true">
          <rect width="72" height="72" fill="var(--color-orange)" />
          <path d="m18 37 13 13 24-28" pathLength={1} />
        </svg>
        <h1 className="max-w-[13em]">{t.h1}</h1>
        <p className="type-lead mt-5 max-w-[36rem]">{t.text}</p>
        {dateien ? <p className="mt-4 max-w-[36rem]">{dateien === 1 ? "Ihre Datei ist" : `Ihre ${dateien} Dateien sind`} auch angekommen.</p> : null}
        {suche.mail === "ja" ? (
          <p className="mt-4 max-w-[36rem]">
            Sie bekommen in der Regel gleich eine Bestätigung per E-Mail. Ist nach ein paar Minuten nichts da? Dann sehen Sie bitte im Spam-Ordner nach oder rufen Sie uns an.
          </p>
        ) : null}
        {nr ? (
          <div className="mt-7">
            <p className="danke__nummer">{nr}</p>
            <p className="mt-3 max-w-[34rem] text-grau">Unter dieser Nummer finden wir Ihre Nachricht. Nennen Sie sie bitte, wenn Sie uns anrufen oder schreiben.</p>
          </div>
        ) : null}
        <div className="mt-7 flex flex-wrap gap-3">
          {art === "anfrage" ? (
            <Button href={whatsappHref(`Guten Tag, hier sind ${dateien ? "weitere " : ""}Fotos zu meiner Anfrage${nr ? ` ${nr}` : ""}.`)} variant="linie">
              {dateien ? "Weitere Fotos" : "Fotos"} per WhatsApp senden
            </Button>
          ) : null}
          <Button href={phone.telHref} variant="linie">
            Anrufen: {phone.display}
          </Button>
        </div>
        <p className="mt-3 text-grau">Erreichbar {SITE_HOURS.text}.</p>
      </section>

      {art === "anfrage" ? (
        <section className="abschnitt bg-weiss" aria-labelledby="danach">
          <div className="wrap">
            <h2 id="danach" className="mb-9 lg:mb-14">
              So geht es weiter
            </h2>
            <Schritte items={NACH_DER_ANFRAGE} breit />
          </div>
        </section>
      ) : null}

      {nr && art !== "bewerbung" ? (
        <section className="abschnitt" aria-labelledby="quelle">
          <div className="wrap">
            {suche.antwort === "ja" ? (
              <h2 id="quelle">Danke für Ihre Antwort</h2>
            ) : (
              <>
                <h2 id="quelle">Eine Frage noch: Wie sind Sie auf uns gekommen?</h2>
                <p className="mt-3 text-grau">Freiwillig. Es hilft uns zu verstehen, wo man uns findet.</p>
                <form action="/api/lead/quelle" method="post" encType="multipart/form-data">
                  <input type="hidden" name="nr" value={nr} />
                  <input type="hidden" name="art" value={art} />
                  {suche.mail === "ja" ? <input type="hidden" name="mail" value="ja" /> : null}
                  {dateien ? <input type="hidden" name="dateien" value={dateien} /> : null}
                  <div className="danke__quellen">
                    {QUELLEN.map((q) => (
                      <button key={q.value} type="submit" name="quelle" value={q.value} className="btn btn--linie btn--klein">
                        {q.label}
                      </button>
                    ))}
                  </div>
                </form>
              </>
            )}
          </div>
        </section>
      ) : null}
    </div>
  );
}
