import type { GuideContent } from "@/content/types";
import { kostenTreppenhaus } from "./kosten-treppenhausreinigung";
import { raeumpflicht } from "./raeum-und-streupflicht";
import { raffstoreReinigen } from "./raffstore-reinigen";
import { angeboteVergleichen } from "./reinigungsangebote-vergleichen";
import { reinwasser } from "./reinwasser-verfahren";
import { unterhaltOderGrund } from "./unterhaltsreinigung-oder-grundreinigung";

/** Alle Ratgeber. Eine Quelle für Übersicht, Seiten, Sitemap und llms.txt. */
export const GUIDES: readonly GuideContent[] = [
  raffstoreReinigen,
  reinwasser,
  kostenTreppenhaus,
  angeboteVergleichen,
  unterhaltOderGrund,
  raeumpflicht,
];
