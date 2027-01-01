import { Bild } from "@/components/ui/Bild";
import { Hinweis3D } from "@/components/ui/Hinweis3D";

/**
 * Dieselben Räume vor und nach der Reinigung, als 3D-Modell.
 * Beim Scrollen zieht eine orange Kante von links nach rechts und lässt den Boden sauber zurück. Hochscrollen dreht das um.
 * Ohne Bewegung steht die Kante in der Mitte, dann sind beide Zustände zu sehen.
 */
export function Vergleich({ sizes = "(min-width: 64rem) 66vw, 100vw" }: { sizes?: string }) {
  return (
    <div className="vergleich">
      <Bild src="/3d/nachher.webp" alt="3D-Modell leerer Räume nach der Reinigung: Der helle Fliesenboden ist sauber und glänzt." sizes={sizes} />
      <span className="vergleich__wort">Nachher</span>
      <div className="vergleich__vorher">
        <Bild src="/3d/vorher.webp" alt="Dieselben Räume vor der Reinigung: Auf dem Boden liegen Baustaub, Putzreste und Folie." sizes={sizes} />
        <span className="vergleich__wort">Vorher</span>
      </div>
      <div className="vergleich__kante" aria-hidden />
      <Hinweis3D />
    </div>
  );
}
