import type { Metadata } from "next";
import { Ablauf } from "@/components/home/Ablauf";
import { Angebot } from "@/components/home/Angebot";
import { Einblicke } from "@/components/home/Einblicke";
import { Kurzprofil } from "@/components/home/Kurzprofil";
import { Startbereich } from "@/components/home/Startbereich";
import { Zielgruppen } from "@/components/home/Zielgruppen";
import { Zuhause } from "@/components/home/Zuhause";
import { PortalBilder } from "@/components/secureops/PortalBilder";
import { JsonLd } from "@/components/JsonLd";
import { Abschluss } from "@/components/ui/Abschluss";
import { Einsatzgebiet } from "@/components/ui/Einsatzgebiet";
import { Fragen } from "@/components/ui/Fragen";
import { STARTSEITE_FRAGEN } from "@/content/startseite";
import { faqNode } from "@/lib/seo/jsonld";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({
  title: "Gebäudereinigung Meßstetten & Zollernalbkreis | Saubermatik",
  description:
    "Büro, Treppenhaus, Fenster, Außenanlagen und Winterdienst für Firmen und Privatleute im Zollernalbkreis und in Rottweil. Angebot kostenlos.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Startbereich />
      <Angebot />
      <Einblicke />
      <PortalBilder kurz />
      <Zuhause />
      <Ablauf />
      <Zielgruppen />
      <Kurzprofil />
      <Einsatzgebiet />
      <Fragen items={STARTSEITE_FRAGEN} />
      <Abschluss />
      <JsonLd nodes={[faqNode(STARTSEITE_FRAGEN)]} />
    </>
  );
}
