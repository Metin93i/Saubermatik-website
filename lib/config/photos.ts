/**
 * Echte Fotos von Einsätzen. Nur diese Bilder zeigen, keine Symbolbilder und keine KI-Bilder (Ausnahme: der Film oben, `components/home/Startfilm.tsx`).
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
  raffstoreEinsatz: {
    src: "/images/einsatz-raffstore-im-einsatz.jpg",
    width: 1238,
    height: 2200,
    alt: "Eine Person mit Saubermatik-Pullover reinigt einen Raffstore mit einer Bürste, daneben steht der Wasserfilter.",
    caption: "Raffstore-Reinigung mit Bürste und gefiltertem Wasser.",
  },
  raffstoreLamellen: {
    src: "/images/einsatz-raffstore-lamellen.jpg",
    width: 1600,
    height: 2133,
    alt: "Nahaufnahme von grauen Raffstore-Lamellen an einer roten Fassade, mit Wassertropfen.",
    caption: "Lamellen aus der Nähe.",
  },
  raffstoreBuero: {
    src: "/images/einsatz-raffstore-buero.jpg",
    width: 1600,
    height: 2133,
    alt: "Lange Raffstore-Front an einem Gebäude mit rotem Sockel.",
    caption: "Raffstore-Front an einem Gebäude.",
  },
  raffstoreTropfen: {
    src: "/images/einsatz-raffstore-tropfen.jpg",
    width: 1512,
    height: 2016,
    alt: "Raffstore-Lamellen und Fenster mit frischen Wassertropfen.",
    caption: "Raffstore mit Wasser auf Lamellen und Glas.",
  },
  raffstoreFlechten: {
    src: "/images/einsatz-raffstore-flechten.jpg",
    width: 1600,
    height: 2133,
    alt: "Gelbe Flechten wachsen an den Seilen eines Raffstores.",
    caption: "Flechten an den Seilen. So etwas sammelt sich mit der Zeit.",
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
