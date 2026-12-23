import type { AudienceContent } from "@/content/types";
import { buero } from "./buero-gewerbe";
import { hausverwaltungen } from "./hausverwaltungen";
import { praxen } from "./praxen-gesundheitswesen";

/** Seiten unter /zielgruppen. Privathaushalte haben keine eigene Seite, sie finden alles bei Raffstore und Fenster. */
export const AUDIENCE_CONTENT: readonly AudienceContent[] = [hausverwaltungen, buero, praxen];
