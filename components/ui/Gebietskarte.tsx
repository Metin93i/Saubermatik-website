import type { CSSProperties } from "react";
import type { CitySlug } from "@/lib/config/cities";
import { AREA_POINTS, LAKES, MAP, MAP_CITIES, MAP_HOME, RIVERS } from "@/lib/config/map";
import "./gebietskarte.css";

const GANZ = `0 0 ${MAP.width} ${MAP.height}`;
/** Ausschnitt von Tübingen bis Tuttlingen. */
const NAH = `0 330 ${MAP.width} 730`;

/**
 * Selbst gezeichnete Karte des Einsatzgebiets. Keine fremden Kartendienste, keine Cookies.
 * Alle Orte stehen zusätzlich als Text auf der Seite. `nah` zeigt nur die Gegend um den Sitz.
 */
export function Gebietskarte({ highlight, nah = false, className = "" }: { highlight?: CitySlug; nah?: boolean; className?: string }) {
  return (
    <svg
      viewBox={nah ? NAH : GANZ}
      className={`karte ${className}`}
      role="img"
      aria-label={
        nah
          ? "Vereinfachte Karte: Meßstetten liegt auf der Schwäbischen Alb, südlich von Balingen und Albstadt."
          : "Vereinfachte Karte: Regelmäßige Reinigung rund um Meßstetten, von Rottweil und Tuttlingen bis Tübingen und Sigmaringen. Einzelne Aufträge bis Stuttgart und an den Bodensee."
      }
      style={{ "--sitz-x": `${MAP_HOME.x}px`, "--sitz-y": `${MAP_HOME.y}px` } as CSSProperties}
    >
      <g className="karte__wasser">
        {LAKES.map((d) => (
          <path key={d.slice(0, 16)} d={d} className="karte__see" />
        ))}
        {RIVERS.map((r) => (
          <path key={r.id} d={r.d} pathLength={1} className="karte__fluss" />
        ))}
      </g>
      <polygon points={AREA_POINTS} className="karte__gebiet" />
      <g className="karte__namen">
        <text x="640" y="196" transform="rotate(34 640 196)">
          Neckar
        </text>
        <text x="806" y="826" transform="rotate(-30 806 826)">
          Donau
        </text>
        <text x="742" y="1290">
          Bodensee
        </text>
      </g>
      {MAP_CITIES.map((c) => (
        <g
          key={c.slug}
          className="karte__ort"
          data-art={c.slug === "messstetten" ? "sitz" : c.tier}
          data-hier={c.slug === highlight ? "true" : undefined}
          style={{ "--fern": c.far } as CSSProperties}
        >
          {c.slug === "messstetten" ? (
            <rect x={c.x - 13} y={c.y - 13} width="26" height="26" />
          ) : (
            <circle cx={c.x} cy={c.y} r={c.tier === "projekt" ? 8 : 9} />
          )}
          {/* Der Punkt des gezeigten Orts ist größer. Sein Name rückt deshalb etwas ab. */}
          <text x={c.label.x + (c.slug === highlight ? (c.label.anchor === "end" ? -9 : 9) : 0)} y={c.label.y} textAnchor={c.label.anchor}>
            {c.name}
          </text>
        </g>
      ))}
    </svg>
  );
}
