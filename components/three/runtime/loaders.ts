import type { SceneModule } from "../scene-types";
import type { SceneModuleId } from "../scenes";

/** Jedes Modell ist ein eigenes, nachgeladenes Paket. */
const LOADERS: Record<SceneModuleId, () => Promise<SceneModule>> = {
  objekt: () => import("../scenes/ObjektScene"),
  "objekt-still": () => import("../scenes/ObjektStill"),
  raffstore: () => import("../scenes/RaffstoreScene"),
};

const cache = new Map<SceneModuleId, Promise<SceneModule>>();

export function loadScene(id: SceneModuleId): Promise<SceneModule> {
  let p = cache.get(id);
  if (!p) {
    p = LOADERS[id]();
    cache.set(id, p);
  }
  return p;
}
