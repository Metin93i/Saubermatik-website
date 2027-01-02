import type { GuideContent } from "@/content/types";
import { bauendreinigung } from "./bauendreinigung";
import { kehrwoche } from "./kehrwoche";
import { kostenBuero } from "./kosten-bueroreinigung";
import { kostenTreppenhaus } from "./kosten-treppenhausreinigung";
import { raeumpflicht } from "./raeum-und-streupflicht";
import { raffstoreReinigen } from "./raffstore-reinigen";
import { angeboteVergleichen } from "./reinigungsangebote-vergleichen";
import { firmaWechseln } from "./reinigungsfirma-wechseln";
import { reinwasser } from "./reinwasser-verfahren";
import { unterhaltOderGrund } from "./unterhaltsreinigung-oder-grundreinigung";

/** Alle Ratgeber. Eine Quelle für Übersicht, Seiten, Sitemap und llms.txt. */
export const GUIDES: readonly GuideContent[] = [
  kostenBuero,
  kostenTreppenhaus,
  angeboteVergleichen,
  firmaWechseln,
  kehrwoche,
  raeumpflicht,
  bauendreinigung,
  unterhaltOderGrund,
  reinwasser,
  raffstoreReinigen,
];
