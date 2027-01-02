import type { Metadata } from "next";
import { Ablauf } from "@/components/home/Ablauf";
import { Angebot } from "@/components/home/Angebot";
import { Einblicke } from "@/components/home/Einblicke";
import { Kurzprofil } from "@/components/home/Kurzprofil";
import { Startbereich } from "@/components/home/Startbereich";
import { VorherNachher } from "@/components/home/VorherNachher";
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
    "Büro, Treppenhaus, Fenster und Garten: Reinigung und Pflege für Firmen, Hausverwaltungen und Privatleute. Zollernalbkreis und Rottweil. Angebot kostenlos.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Startbereich />
      <Einblicke />
      <Angebot />
      <VorherNachher />
      <Zuhause />
      <Ablauf />
      <Kurzprofil />
      <PortalBilder kurz />
      <Einsatzgebiet />
      <Fragen items={STARTSEITE_FRAGEN} />
      <Abschluss />
      <JsonLd nodes={[faqNode(STARTSEITE_FRAGEN)]} />
    </>
  );
}
