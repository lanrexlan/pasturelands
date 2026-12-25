import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { photos } from "@/lib/site-photos";
import { PhotoFigure } from "../PhotoFigure";
import { Container, Eyebrow } from "../ui";

const checks = [
  {
    title: "Land registry search",
    body: "We search the title at the land registry (AGIS in Abuja, the Lands Registry in Lagos) to confirm who owns the property.",
  },
  {
    title: "Survey check",
    body: "We check the survey plan against the land itself, and that the land is not under government acquisition.",
  },
  {
    title: "All owners sign",
    body: "Everyone with a legal interest signs, including every family member with a share in an inherited home.",
  },
  {
    title: "No charges or court cases",
    body: "We confirm there is no mortgage or other charge on the property and no court case over it.",
  },
  {
    title: "Lawyer sign-off before payment",
    body: "No money moves until our lawyer has reviewed everything and signed off in writing.",
  },
];

/** A paper checklist laid over the edge of a photo. */
export function Verification() {
  return (
    <section aria-labelledby="verify-heading" className="bg-sand py-16 lg:py-24">
      <Container className="lg:grid lg:grid-cols-12 lg:items-center">
        <PhotoFigure
          photo={photos.verify}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-[4/3] lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:aspect-auto lg:h-[calc(100%-6rem)]"
          captionClassName="left-0 top-0 lg:bottom-0 lg:top-auto"
        />
        <div className="relative z-10 mx-0 -mt-10 ml-4 border-t-4 border-terracotta bg-paper p-6 sm:ml-12 sm:p-10 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:m-0 lg:p-12">
          <Eyebrow>Our verification promise</Eyebrow>
          <h2 id="verify-heading" className="mt-4 text-[2.25rem] sm:text-[3rem]">
            We check every title before we pay for it.
          </h2>
          <p className="mt-5">
            This protects you as a seller, because the sale won&apos;t fall apart later. And it protects the next buyer,
            because the home they buy from us has already been checked.
          </p>
          <ol className="mt-8 grid gap-6">
            {checks.map((c) => (
              <li key={c.title} className="flex gap-4">
                <CheckIcon size={24} weight="bold" className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-[1.0625rem] font-bold leading-snug text-green-900">{c.title}</h3>
                  <p className="mt-1 text-base">{c.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
