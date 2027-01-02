import type { CSSProperties } from "react";
import { Bild } from "@/components/ui/Bild";
import { Fakten } from "@/components/ui/Fakten";
import { Foto } from "@/components/ui/Foto";
import { Galerie } from "@/components/ui/Galerie";
import { HinweisFoto } from "@/components/ui/Hinweis3D";
import { Satz } from "@/components/ui/Satz";
import { Schritte } from "@/components/ui/Schritte";
import { Tabelle } from "@/components/ui/Tabelle";
import { Vergleich } from "@/components/ui/Vergleich";
import { Zeilen } from "@/components/ui/Zeilen";
import type { Block } from "@/content/types";
import { PHOTOS } from "@/lib/config/photos";

/** Farben der Tücher. Nur hier, sie gehören nicht zur Gestaltung der Seite. */
const TUCH = { rot: "#c63b32", gelb: "#f2c230", blau: "#3d78b8", gruen: "#4f9358" } as const;

/** Stellt einen Baustein aus den Inhalten dar. */
function Baustein({ block, breit }: { block: Block; breit: boolean }) {
  switch (block.kind) {
    case "text":
      return (
        <div className="absatz" lang={block.lang}>
          {(typeof block.text === "string" ? [block.text] : block.text).map((t) => (
            <p key={t.slice(0, 60)}>
              <Satz>{t}</Satz>
            </p>
          ))}
        </div>
      );
    case "schritte":
      return <Schritte items={block.items} breit={breit} />;
    case "liste":
      return (
        <ul className="punkte" data-art={block.art}>
          {block.items.map((t) => (
            <li key={t.slice(0, 60)}>
              <Satz>{t}</Satz>
            </li>
          ))}
        </ul>
      );
    case "umfang":
      return (
        <div className="umfang">
          {(["ja", "nein"] as const).map((art) => (
            <div key={art}>
              <h3>{block[art].title}</h3>
              <ul className="punkte" data-art={art}>
                {block[art].items.map((t) => (
                  <li key={t.slice(0, 60)}>
                    <Satz>{t}</Satz>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "tabelle":
      return <Tabelle caption={block.caption} head={block.head} rows={block.rows} />;
    case "angaben":
      return <Fakten items={block.items.map((a) => ({ term: a.term, text: <Satz>{a.text}</Satz> }))} />;
    case "bereiche":
      return (
        <div className="bereiche" data-foto={block.photo ? "ja" : "nein"}>
          {block.photo ? (
            <div className="bereiche__foto">
              <Bild src={PHOTOS[block.photo].src} alt={PHOTOS[block.photo].alt} sizes="(min-width: 64rem) 34rem, 100vw" style={{ objectPosition: block.position }} />
              <HinweisFoto />
            </div>
          ) : null}
          <ul className="bereiche__liste linie-oben">
            {block.items.map((b) => (
              <li key={b.title}>
                <h3>{b.title}</h3>
                <p>
                  <Satz>{b.text}</Satz>
                </p>
              </li>
            ))}
          </ul>
        </div>
      );
    case "tuecher":
      return (
        <ul className="tuecher">
          {block.items.map((t) => (
            <li key={t.farbe}>
              <div aria-hidden className="tuecher__tuch" style={{ "--tuch": TUCH[t.farbe] } as CSSProperties} />
              <h3>{t.title}</h3>
              <p className="mt-1">
                <Satz>{t.text}</Satz>
              </p>
            </li>
          ))}
        </ul>
      );
    case "foto":
      return <Foto photo={block.photo} caption={block.caption} sizes="(min-width: 64rem) 28rem, 100vw" className="max-w-md" />;
    case "fotos":
      return (
        <div className="grid items-start gap-4 min-[16.5rem]:grid-cols-2 sm:gap-6">
          {block.photos.map((photo) => (
            <Foto key={photo} photo={photo} ratio="3/4" sizes="(min-width: 64rem) 24rem, 50vw" />
          ))}
        </div>
      );
    case "vergleich":
      return <Vergleich sizes="(min-width: 90rem) 84rem, (min-width: 40rem) 100vw, 140vw" />;
    case "galerie":
      return <Galerie photos={block.photos} film={block.film} eng={!breit} />;
    case "hinweis":
      return (
        <p className="hinweis">
          <Satz>{block.text}</Satz>
        </p>
      );
    case "links":
      return <Zeilen items={block.items} />;
    case "quellen":
      return (
        <div className="quellen">
          <p>Quellen, recherchiert im {block.stand}:</p>
          <ul>
            {block.items.map((q) => (
              <li key={q.href}>
                <a href={q.href} rel="noopener" className="link">
                  {q.title}
                </a>
              </li>
            ))}
          </ul>
          {block.zusatz ? <p>{block.zusatz}</p> : null}
        </div>
      );
  }
}

export function Bloecke({ blocks, breit = false }: { blocks: readonly Block[]; breit?: boolean }) {
  return (
    <div className="bloecke" data-breit={breit || undefined}>
      {blocks.map((block, i) => (
        <Baustein key={i} block={block} breit={breit} />
      ))}
    </div>
  );
}
