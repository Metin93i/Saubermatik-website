import { Foto } from "@/components/ui/Foto";

/** Drei echte Fotos. Verschieden groß, wie im Album. */
export function Einblicke() {
  return (
    <section className="abschnitt" aria-labelledby="einblicke">
      <div className="wrap grid gap-x-6 gap-y-10 lg:grid-cols-12">
        <Foto photo="glasfassade" sizes="(min-width: 64rem) 42rem, 100vw" className="max-lg:order-2 lg:col-span-6" />
        <div className="flex flex-col justify-between gap-10 max-lg:contents lg:col-span-6 lg:pl-10">
          <div className="max-lg:order-1">
            <h2 id="einblicke">So sieht unsere Arbeit aus</h2>
            <p className="mt-4 max-w-[34rem]">
              Diese Fotos zeigen echte Einsätze. Symbolbilder verwenden wir nicht. Viele Fenster und Glasflächen erreichen wir mit der
              Teleskopstange vom Boden aus.
            </p>
          </div>
          <div className="grid grid-cols-2 items-start gap-4 max-lg:order-3 sm:gap-6">
            <Foto photo="fensterfront" ratio="3/4" sizes="(min-width: 64rem) 20rem, 50vw" />
            <Foto photo="gruenpflege" ratio="3/4" sizes="(min-width: 64rem) 20rem, 50vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
