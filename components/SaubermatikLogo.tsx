/* eslint-disable @next/next/no-img-element -- SVG-Dateien brauchen keine Bildoptimierung. */

/** Wortmarke als Vektordatei. `hell` ist die Fassung für dunklen Grund. */
export function SaubermatikLogo({ tone = "dunkel", className = "" }: { tone?: "dunkel" | "hell"; className?: string }) {
  return (
    <img
      src={tone === "hell" ? "/logo-hell.svg" : "/logo.svg"}
      alt="Saubermatik Reinigungsservice"
      width={1301}
      height={229}
      decoding="async"
      className={className}
    />
  );
}
