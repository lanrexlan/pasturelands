import { hasWhatsApp, whatsappLink } from "@/lib/site";
import { photos } from "@/lib/site-photos";
import { PhotoFigure } from "../PhotoFigure";
import { Arrow, ButtonLink, WhatsAppIcon } from "../ui";

/** Words on green, photo beside them. On phones the photo comes first. */
export function Hero() {
  return (
    <section className="on-dark grid bg-green-900 text-mist lg:min-h-[min(760px,calc(100dvh-6rem))] lg:grid-cols-[minmax(0,57fr)_minmax(0,43fr)]">
      <PhotoFigure
        photo={photos.hero}
        sizes="(min-width: 1024px) 43vw, 100vw"
        preload
        className="aspect-[16/10] sm:aspect-[2/1] lg:order-2 lg:aspect-auto"
      />
      <div className="flex flex-col justify-center px-6 py-10 sm:px-12 sm:py-14 lg:py-16 lg:pl-20 lg:pr-8 min-[1440px]:pl-[calc((100vw-1440px)/2+5rem)]">
        <h1 className="text-[clamp(2.9rem,5.9vw,6.25rem)] leading-[1.04] tracking-[-0.035em] text-sand">
          Your home.
          <br />
          Your next chapter.
        </h1>
        <p className="mt-6 text-[1.3rem] leading-normal text-sand lg:mt-9 lg:text-[1.65rem]">
          A direct sale. A clear offer.
          <br />
          Payment within weeks.
        </p>
        <p className="mt-3 max-w-md">We buy homes in Abuja and Lagos, with no agents and no fees to you.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5 lg:mt-10">
          <ButtonLink href="/sell" variant="light" className="min-h-14 px-8">
            Get a cash offer <Arrow />
          </ButtonLink>
          {hasWhatsApp && (
            <a
              href={whatsappLink("Hello Pasturelands, I'd like to talk about selling my home.")}
              className="inline-flex min-h-11 items-center gap-2.5 text-sand underline underline-offset-4"
              data-wa-inline
            >
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          )}
        </div>
        <p className="mt-5 text-[0.9375rem]">About 3 minutes. No obligation. We check the title before we pay.</p>
      </div>
    </section>
  );
}
