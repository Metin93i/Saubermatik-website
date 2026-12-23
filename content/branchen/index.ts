import type { AudienceContent } from "@/content/types";
import { buero } from "./buero-gewerbe";
import { hausverwaltungen } from "./hausverwaltungen";
import { praxen } from "./praxen-gesundheitswesen";
import { privat } from "./privathaushalte";

/** Seiten unter /zielgruppen, in derselben Reihenfolge wie in lib/config/audiences.ts. */
export const AUDIENCE_CONTENT: readonly AudienceContent[] = [hausverwaltungen, buero, praxen, privat];
