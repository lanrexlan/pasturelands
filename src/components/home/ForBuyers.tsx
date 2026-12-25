import { photos } from "@/lib/site-photos";
import { PhotoFigure } from "../PhotoFigure";
import { Arrow, ButtonLink, Eyebrow } from "../ui";

/** Photo and terracotta panel side by side, edge to edge. */
export function ForBuyers() {
  return (
    <section className="grid bg-terracotta text-paper lg:grid-cols-[1.35fr_1fr]" aria-labelledby="buyers-heading">
      <PhotoFigure photo={photos.buyers} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[4/3] lg:aspect-auto lg:min-h-[600px]" />
      <div className="on-dark flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16 lg:py-20 xl:px-20">
        <Eyebrow tone="sand">For buyers</Eyebrow>
        <h2 id="buyers-heading" className="section-title mt-5 text-paper">Verified homes. No agency fee.</h2>
        <p className="mt-6 max-w-md">Renovated homes in Abuja and Lagos. Buy directly from us, with the title already checked.</p>
        <ButtonLink href="/homes" variant="light" className="mt-8 self-start">Explore homes <Arrow /></ButtonLink>
      </div>
    </section>
  );
}
