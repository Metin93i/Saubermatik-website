import type { CityContent } from "@/content/types";
import type { CityPageSlug } from "@/lib/config/cities";
import { albstadt } from "./albstadt";
import { balingen } from "./balingen";
import { burladingen } from "./burladingen";
import { hechingen } from "./hechingen";
import { messstetten } from "./messstetten";
import { rottweil } from "./rottweil";
import { sigmaringen } from "./sigmaringen";
import { spaichingen } from "./spaichingen";
import { tuebingen } from "./tuebingen";
import { tuttlingen } from "./tuttlingen";

/** Inhalte der Ortsseiten. Eine neue Ortsseite nur mit echten Angaben zum Ort anlegen. */
export const CITY_CONTENT: Record<CityPageSlug, CityContent> = {
  messstetten,
  albstadt,
  balingen,
  hechingen,
  burladingen,
  sigmaringen,
  rottweil,
  spaichingen,
  tuttlingen,
  tuebingen,
};
