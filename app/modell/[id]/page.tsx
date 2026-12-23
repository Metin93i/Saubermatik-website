import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SceneFrame } from "@/components/three/SceneFrame";
import { SCENE_IDS, SCENES, type SceneId } from "@/components/three/scenes";

export const metadata: Metadata = {
  title: "3D-Modell",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return SCENE_IDS.map((id) => ({ id }));
}

/** Einzelansicht eines 3D-Modells. Dient zum Erzeugen der Standbilder. */
export default async function ModellPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!(id in SCENES)) notFound();
  return (
    <div className="fixed inset-0 z-50" data-modell-stage data-w={SCENES[id as SceneId].width} data-h={SCENES[id as SceneId].height}>
      <SceneFrame scene={id as SceneId} alt={SCENES[id as SceneId].alt} sizes="200vh" priority />
    </div>
  );
}
