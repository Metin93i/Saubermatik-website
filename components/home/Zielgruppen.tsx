import { Zeilen } from "@/components/ui/Zeilen";
import { AUDIENCES } from "@/lib/config/audiences";

export function Zielgruppen() {
  return (
    <section className="abschnitt" aria-labelledby="zielgruppen">
      <div className="wrap">
        <h2 id="zielgruppen">Für wen wir arbeiten</h2>
        <Zeilen items={AUDIENCES} className="mt-8 lg:mt-12" />
      </div>
    </section>
  );
}
