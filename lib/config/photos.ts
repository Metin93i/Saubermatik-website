/**
 * Echte Fotos von Einsätzen. Hier stehen nie Symbolbilder oder KI-Bilder. Die 3D-Modelle haben ihr eigenes Verzeichnis in `modelle.ts`.
 * Die Bildzeile nennt nur, was zu sehen ist.
 *
 * `width` und `height` gelten für das fertige Bild. `fensterfront` ist ein Ausschnitt, siehe `scripts/bilder.mjs`.
 * Ein früheres Foto zur Fensterreinigung mit einer fremden Werbetafel ist gelöscht. Seine alte Adresse leitet um, siehe `lib/seo/redirects.ts`.
 * Das Gebäude mit dem roten Sockel zeigen wir nicht, bis der Kunde zugestimmt hat.
 * Auch Nahaufnahmen von dort fehlen deshalb. Sie liegen im Projektordner unter `website/fotos-nicht-oeffentlich`.
 * In `fensterfront` ist das Gesicht im Spiegelbild unkenntlich gemacht.
 */
export const PHOTOS = {
  glasfassade: {
    src: "/images/einsatz-glasfassade-hoehe.jpg",
    width: 984,
    height: 1024,
    alt: "Eine Person mit Saubermatik-Shirt reinigt eine hohe Glasfassade mit einer langen Teleskopstange vom Boden aus.",
    caption: "Hohe Glasfassade, gereinigt mit der Teleskopstange vom Boden aus.",
  },
  fensterfront: {
    src: "/images/einsatz-fensterreinigung-hero.jpg",
    width: 512,
    height: 800,
    alt: "Eine Person mit Saubermatik-Jacke reinigt die Fensterfront eines Gewerbegebäudes mit einer Teleskopstange.",
    caption: "Glasfront an einem Gewerbegebäude.",
  },
  gruenpflege: {
    src: "/images/einsatz-gruenanlagenpflege.jpg",
    width: 768,
    height: 1024,
    alt: "Eine Person mit Saubermatik-Shirt schneidet mit einem Rasentrimmer Bewuchs an einem Gartenhaus.",
    caption: "Grünpflege mit dem Rasentrimmer.",
  },
  raffstoreEinsatz: {
    src: "/images/einsatz-raffstore-im-einsatz.jpg",
    width: 1238,
    height: 2200,
    alt: "Eine Person mit Saubermatik-Pullover reinigt einen Raffstore mit einer Bürste, daneben steht der Wasserfilter.",
    caption: "Raffstore-Reinigung mit Bürste und gefiltertem Wasser.",
  },
  glasStange: {
    src: "/images/einsatz-glas-stange.jpg",
    width: 1600,
    height: 2133,
    alt: "Eine Bürste an einer Teleskopstange reinigt ein Fenster.",
    caption: "Glasreinigung mit Bürste an der Stange.",
  },
  rasenpflege: {
    src: "/images/einsatz-rasenpflege.jpg",
    width: 1330,
    height: 1940,
    alt: "Gemähter Rasen mit jungen Bäumen neben einem Gewerbegebäude.",
    caption: "Rasen an einem Gewerbegebäude.",
  },
} as const;

export type PhotoId = keyof typeof PHOTOS;
