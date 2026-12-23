import type { Metadata } from "next";
import { Ablauf } from "@/components/home/Ablauf";
import { Einblicke } from "@/components/home/Einblicke";
import { Kurzprofil } from "@/components/home/Kurzprofil";
import { Startbereich } from "@/components/home/Startbereich";
import { Zielgruppen } from "@/components/home/Zielgruppen";
import { JsonLd } from "@/components/JsonLd";
import { Abschluss } from "@/components/ui/Abschluss";
import { Einsatzgebiet } from "@/components/ui/Einsatzgebiet";
import { Fragen } from "@/components/ui/Fragen";
import { STARTSEITE_FRAGEN } from "@/content/startseite";
import { faqNode } from "@/lib/seo/jsonld";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Startbereich />
      <Einblicke />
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
