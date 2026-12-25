import Link from "next/link";
import { photos } from "@/lib/site-photos";
import { PhotoFigure } from "../PhotoFigure";
import { Container, Eyebrow } from "../ui";

const sellers: { who: string; line: string; href?: string; more?: string }[] = [
  {
    who: "Relocating abroad",
    line: "You have a flight date and can't wait six months for a buyer. We can work to your timetable.",
  },
  {
    who: "Selling an inherited home",
    line: "The family has agreed to sell. We make sure every owner signs, so the sale is clean and final.",
    href: "/sell/inherited-home",
    more: "How it works for families",
  },
  {
    who: "Living outside Nigeria",
    line: "You own a home in Abuja or Lagos but can't be here to manage a sale. We deal with you by WhatsApp and email.",
    href: "/sell/from-abroad",
    more: "How to sell from abroad",
  },
  {
    who: "Under financial pressure",
    line: "You need the money soon and want a quiet sale without a signboard outside the gate.",
  },
  {
    who: "Developers with unsold units",
    line: "You have finished units still on your books and want to clear them in one transaction.",
  },
];

/** Five kinds of seller and one photo, in a grid of six equal tiles. */
export function WhoWeHelp() {
  return (
    <section aria-labelledby="who-heading" className="on-dark bg-green-900 py-16 text-mist lg:py-24">
      <Container>
        <Eyebrow tone="gold">Who we help</Eyebrow>
        <h2 id="who-heading" className="section-title mt-5 max-w-4xl text-sand">
          For owners who need a sale that is quick and certain.
        </h2>
        <p className="mt-6 max-w-2xl">
          An agent&apos;s job is to find a buyer. We are the buyer, so there is no waiting to see who turns up. Flats,
          terraces, duplexes, bungalows: we buy all kinds of homes.
        </p>
        <ul className="mt-12 grid gap-px bg-green-700 sm:grid-cols-2 lg:grid-cols-3">
          {sellers.map((s) => (
            <li key={s.who} className="bg-green-900 py-8 sm:p-8 lg:min-h-64">
              <h3 className="text-[1.75rem] text-sand">{s.who}</h3>
              <p className="mt-3">{s.line}</p>
              {s.href && (
                <Link href={s.href} className="mt-3 inline-flex min-h-11 items-center font-bold text-gold underline underline-offset-4">
                  {s.more}
                </Link>
              )}
            </li>
          ))}
          <li className="bg-green-900">
            <PhotoFigure photo={photos.who} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="h-full min-h-64" />
          </li>
        </ul>
      </Container>
    </section>
  );
}
