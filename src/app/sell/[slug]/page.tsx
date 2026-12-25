import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { FinalCta } from "@/components/home/FinalCta";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PageIntro } from "@/components/PageIntro";
import { PhotoFigure } from "@/components/PhotoFigure";
import { Arrow, ButtonLink, Container, Eyebrow, WhatsAppIcon, buttonStyles } from "@/components/ui";
import { getSellGuide, sellGuides } from "@/lib/sell-guides";
import { hasWhatsApp, whatsappLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return sellGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/sell/[slug]">): Promise<Metadata> {
  const guide = getSellGuide((await params).slug);
  if (!guide) return {};
  return {
    title: guide.metaTitle,
    description: guide.description,
    alternates: { canonical: `/sell/${guide.slug}` },
  };
}

export default async function SellGuidePage({ params }: PageProps<"/sell/[slug]">) {
  const guide = getSellGuide((await params).slug);
  if (!guide) notFound();
  const others = sellGuides.filter((g) => g.slug !== guide.slug);

  return (
    <>
      <PageIntro
        eyebrow={guide.eyebrow}
        title={guide.title}
        art={<PhotoFigure photo={guide.photo} sizes="(min-width: 1024px) 40vw, 100vw" preload className="aspect-[4/3] w-full" />}
      >
        <p>{guide.intro}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/sell">
            Get a cash offer <Arrow />
          </ButtonLink>
          {hasWhatsApp && (
            <a href={whatsappLink(guide.whatsapp)} data-wa-inline className={buttonStyles.outlineLight} target="_blank" rel="noopener">
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          )}
        </div>
      </PageIntro>

      <section aria-labelledby="points-heading" className="bg-sand py-16 lg:py-24">
        <Container>
          <Eyebrow>Good to know</Eyebrow>
          <h2 id="points-heading" className="section-title mt-5 max-w-3xl">
            {guide.pointsTitle}
          </h2>
          <ul className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
            {guide.points.map((p) => (
              <li key={p.title} className="border-t-2 border-green-900 pt-6">
                <h3 className="text-[1.625rem]">{p.title}</h3>
                <p className="mt-3">{p.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="documents-heading" className="on-dark bg-green-900 py-16 text-mist lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <Eyebrow tone="gold">Documents</Eyebrow>
            <h2 id="documents-heading" className="section-title mt-5 text-sand">
              {guide.documentsTitle}
            </h2>
            <p className="mt-6 max-w-md">{guide.documentsIntro}</p>
          </div>
          <ul className="border-t border-green-700">
            {guide.documents.map((d) => (
              <li key={d} className="flex gap-4 border-b border-green-700 py-4 text-[1.0625rem] text-sand">
                <CheckIcon size={22} weight="bold" className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <HowItWorks />

      <section aria-labelledby="questions-heading" className="bg-sand py-16 lg:py-24">
        <Container>
          <Eyebrow>Questions</Eyebrow>
          <h2 id="questions-heading" className="section-title mt-5">
            What owners ask us.
          </h2>
          <dl className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-2">
            {guide.questions.map((f) => (
              <div key={f.q} className="border-t border-green-900 pt-5">
                <dt className="text-[1.125rem] font-bold leading-snug text-green-900">{f.q}</dt>
                <dd className="mt-3 max-w-2xl">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 max-w-2xl text-[0.9375rem]">
            This page is general information, not legal or tax advice. Rules and charges change, so check your own case
            with a lawyer.
          </p>
        </Container>
      </section>

      <section aria-labelledby="more-heading" className="bg-paper py-16">
        <Container>
          <h2 id="more-heading" className="text-[2rem]">
            More for sellers
          </h2>
          <ul className="mt-8 grid gap-6 md:auto-cols-fr md:grid-flow-col md:gap-8">
            {others.map((g) => (
              <li key={g.slug} className="relative border-t-2 border-green-900 pt-5">
                <Link
                  href={`/sell/${g.slug}`}
                  className="inline-flex items-center gap-2 text-[1.125rem] font-bold text-terracotta underline underline-offset-4 after:absolute after:inset-0"
                >
                  {g.label} <Arrow />
                </Link>
                <p className="mt-2">{g.summary}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
