import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Container } from "@/components/ui";
import { creditedPhotos } from "@/lib/site-photos";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Who took the photos on this website, and the licences they are shared under.",
};

const link = "font-bold text-terracotta underline underline-offset-4";

export default function PhotoCreditsPage() {
  return (
    <>
      <PageIntro eyebrow="Photo credits" title="Who took our photos.">
        <p>
          These photographers share their work under free licences. The photos show places in Nigeria. They are not
          homes that Pasturelands has bought, sold or listed.
        </p>
      </PageIntro>
      <section className="bg-paper py-16 lg:py-24">
        <Container>
          <ul className="max-w-3xl border-t-2 border-green-900">
            {creditedPhotos.map((p) => (
              <li key={p.sourceUrl} className="border-b border-line py-6">
                <h2 className="text-[1.5rem]">{p.place}</h2>
                <p className="mt-2">
                  <a href={p.sourceUrl} className={link}>{p.title}</a> by {p.author}, licensed under{" "}
                  <a href={p.licenceUrl} className={link}>{p.licence}</a>. Cropped, resized and
                  in some cases brightened for this site. Our edited versions are shared under the same licence.
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
