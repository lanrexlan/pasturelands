import { Arrow, ButtonLink, Container, Eyebrow } from "../ui";
export function FinalCta() {
  return <section className="on-dark bg-terracotta py-16 sm:py-24" aria-labelledby="cta-heading"><Container className="grid items-center gap-8 md:grid-cols-[1fr_auto]"><div><Eyebrow tone="sand">Your next chapter</Eyebrow><h2 id="cta-heading" className="section-title mt-5 text-paper">Let’s start with your home.</h2><p className="mt-4 max-w-lg text-paper">About three minutes. No fees, no obligation to accept.</p></div><ButtonLink href="/sell" variant="light">Get a cash offer <Arrow /></ButtonLink></Container></section>;
}
