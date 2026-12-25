import Link from "next/link";
import { PlusIcon, MinusIcon } from "@phosphor-icons/react/dist/ssr";
import { hasWhatsApp, site, telHref } from "@/lib/site";
import { Container, Eyebrow } from "../ui";

export const faqs: { q: string; text: string }[] = [
  {
    q: "How fast do you pay?",
    text: "We aim to pay within weeks of your first message. The title check usually takes the most time. If your documents are complete and every owner is ready to sign, it goes faster.",
  },
  {
    q: "Do I pay any fees?",
    text: "No. You pay no agency fee or commission, and we pay for our own title checks and inspection. If you want your own lawyer to review the sale, that is your choice and your cost.",
  },
  {
    q: "What documents do I need?",
    text: "Send us whatever you have. The most useful are a Certificate of Occupancy (C of O) or Governor's Consent, a Deed of Assignment, a registered survey plan, and ID for every owner. If you're not sure what you hold, tell us and we'll help you work it out.",
  },
  {
    q: "What if my title isn't perfected?",
    text: "Tell us anyway. Many homes in Abuja and Lagos are held on a Deed of Assignment without Governor's Consent. We'll look at your documents and tell you plainly whether we can buy, and what it would take.",
  },
  {
    q: "Which cities do you buy in?",
    text: "Abuja (FCT) first, then Lagos. If your home is somewhere else, you can still send it to us. We'll tell you honestly if it's outside the areas we buy in.",
  },
  {
    q: "Can I sell from abroad?",
    text: "Yes. You can deal with us by WhatsApp, phone and email from anywhere. Documents can be signed through a registered power of attorney or notarised where you live. Our lawyer will confirm what your case needs.",
  },
  {
    q: "Do I have to accept your offer?",
    text: "No. The offer is free and you are under no obligation. If you say no, we'll delete your details on request.",
  },
  {
    q: "How do you work out the offer?",
    text: "We look at the location, the condition, what the renovation will cost and what similar homes nearby sell for. We'll explain how we reached the figure.",
  },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="bg-paper py-16 lg:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_24rem] lg:items-end lg:gap-16">
          <div>
          <Eyebrow>Questions</Eyebrow>
          <h2 id="faq-heading" className="section-title mt-5">
            What owners ask us.
          </h2>
          </div>
          <p>
            Something else on your mind? Ask us on{" "}
            <Link href="/sell" className="font-bold text-terracotta underline underline-offset-4">
              the offer form
            </Link>{" "}
            {hasWhatsApp ? (
              "or on WhatsApp."
            ) : (
              <>
                or call{" "}
                <a href={telHref()} className="font-bold text-terracotta underline underline-offset-4">
                  {site.phone}
                </a>
                .
              </>
            )}
          </p>
        </div>

        <div className="mt-12 grid gap-x-16 lg:grid-cols-2">
          {[faqs.slice(0, 4), faqs.slice(4)].map((column, i) => (
            <div key={i} className={i === 0 ? "border-t-2 border-green-900" : "lg:border-t-2 lg:border-green-900"}>
              {column.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex min-h-16 items-center justify-between gap-6 py-5 font-bold text-green-900">
                    <span className="text-[1.125rem] leading-snug">{f.q}</span>
                    <PlusIcon className="h-5 w-5 shrink-0 text-terracotta group-open:hidden" aria-hidden="true" />
                    <MinusIcon className="hidden h-5 w-5 shrink-0 text-terracotta group-open:block" aria-hidden="true" />
                  </summary>
                  <p className="max-w-2xl pb-6">{f.text}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
