import type { ServiceContent } from "@/content/types";
import type { ServiceSlug } from "@/lib/config/services";
import { entruempelung } from "./entruempelung";
import { fassade } from "./fassadenreinigung";
import { fenster } from "./fenster-glasreinigung";
import { gruen } from "./gruenanlagenpflege";
import { grund } from "./grundreinigung";
import { hausmeister } from "./hausmeisterservice";
import { raffstore } from "./raffstore-lamellenreinigung";
import { treppenhaus } from "./treppenhausreinigung";
import { unterhalt } from "./unterhaltsreinigung";
import { winter } from "./winterdienst";

/** Inhalte aller Leistungsseiten. Fehlt eine Leistung, meldet TypeScript das. */
export const SERVICE_CONTENT: Record<ServiceSlug, ServiceContent> = {
  unterhaltsreinigung: unterhalt,
  "fenster-glasreinigung": fenster,
  "raffstore-lamellenreinigung": raffstore,
  grundreinigung: grund,
  treppenhausreinigung: treppenhaus,
  hausmeisterservice: hausmeister,
  gruenanlagenpflege: gruen,
  winterdienst: winter,
  fassadenreinigung: fassade,
  entruempelung,
};
