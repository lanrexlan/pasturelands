import { Container, Eyebrow } from "../ui";

const steps = [
  ["Tell us about your home", "Share a few details about your property in Abuja or Lagos."],
  ["We verify the title", "Our lawyer checks the registry, survey, owners and any charges before we buy."],
  ["Get a cash offer", "Receive a written offer directly from us. Ask questions, accept or say no."],
  ["Get paid", "Once every owner signs and our lawyer signs off, we complete the sale and pay you."],
];

/** Four steps read left to right on wide screens, top to bottom on phones. */
export function HowItWorks() {
  return (
    <section className="bg-paper py-16 lg:py-24" aria-labelledby="how-heading">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_24rem] lg:items-end lg:gap-16">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2 id="how-heading" className="section-title mt-5">A sale with fewer unknowns.</h2>
          </div>
          <p>A simple, transparent process. You deal with us directly, from your first message to payment.</p>
        </div>
        <ol className="process-list mt-12 lg:mt-16">
          {steps.map(([title, body], i) => (
            <li key={title}>
              <span className="process-number" aria-hidden="true">{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
