import { Film } from "@/components/ui/Film";
import { Foto } from "@/components/ui/Foto";
import type { PhotoId } from "@/lib/config/photos";

/** Echte Aufnahmen im gleichen Ausschnitt. Am Handy zwei nebeneinander, am Rechner vier. */
export function Galerie({ photos, film, eng = false }: { photos: readonly PhotoId[]; film?: boolean; eng?: boolean }) {
  return (
    <div className={`grid items-start gap-x-4 gap-y-7 min-[16.5rem]:grid-cols-2 sm:gap-x-6 ${eng ? "" : "lg:grid-cols-4"}`}>
      {film ? <Film name="raffstore-buerste" label="Video: Eine rotierende Bürste reinigt die Lamellen eines Raffstores mit Wasser." caption="Die Bürste reinigt die Lamellen mit Wasser." /> : null}
      {photos.map((photo) => (
        <Foto key={photo} photo={photo} ratio="3/4" sizes="(min-width: 64rem) 20rem, 50vw" />
      ))}
    </div>
  );
}
