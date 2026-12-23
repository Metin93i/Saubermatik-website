import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SceneFrame } from "@/components/three/SceneFrame";
import { SCENE_IDS, SCENES, type SceneId } from "@/components/three/scenes";

export const metadata: Metadata = {
  title: "3D-Modell",
  robots: { index: false, follow: false },
};

/** Nur beim Entwickeln erreichbar. Auf der veröffentlichten Website antwortet diese Adresse mit 404. */
export const dynamicParams = false;
export function generateStaticParams() {
  return process.env.NODE_ENV === "production" ? [] : SCENE_IDS.map((id) => ({ id }));
}

/** Einzelansicht eines 3D-Modells. Damit baut scripts/standbilder.mjs die Bilder in public/3d. */
export default async function ModellPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!(id in SCENES)) notFound();
  return (
    <div className="fixed inset-0 z-50" data-modell-stage data-w={SCENES[id as SceneId].width} data-h={SCENES[id as SceneId].height}>
      <SceneFrame scene={id as SceneId} alt={SCENES[id as SceneId].alt} sizes="200vh" priority />
    </div>
  );
}
