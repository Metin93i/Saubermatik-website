/**
 * Echte Fotos von Einsätzen. Nur diese Bilder zeigen, keine Symbolbilder und keine KI-Bilder.
 * Die Bildzeile nennt nur, was zu sehen ist.
 *
 * `einsatz-fensterreinigung-reinwasser.jpg` nicht verwenden: Dort ist eine fremde Werbetafel lesbar.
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
    width: 836,
    height: 1024,
    alt: "Eine Person mit Saubermatik-Jacke reinigt die Fensterfront eines Gewerbegebäudes mit einer Teleskopstange. Ein Wasserschlauch liegt auf dem Hof.",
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
