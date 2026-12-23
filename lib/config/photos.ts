/**
 * Echte Fotos von Einsätzen. Nur diese Bilder zeigen, keine Symbolbilder und keine KI-Bilder.
 * Die Bildzeile nennt nur, was zu sehen ist.
 *
 * `width` und `height` gelten für das fertige Bild. `fensterfront` ist ein Ausschnitt, siehe `scripts/bilder.mjs`.
 * `einsatz-fensterreinigung-reinwasser.jpg` nicht verwenden: Dort ist eine fremde Werbetafel lesbar.
 * Die alte Adresse des Fotos leitet deshalb um, siehe `lib/seo/redirects.ts`.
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
} as const;

export type PhotoId = keyof typeof PHOTOS;
