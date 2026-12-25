import { site } from "./site";
import { photos, type Photo } from "./site-photos";

/*
 * The seller guides at /sell/<slug>: one per place or situation people search for.
 *
 * Keep the legal points general. Rules and fees change, and the founders' lawyer
 * should review any new claim before it goes live. Don't promise anything here
 * that the home page or the offer form doesn't already promise.
 */
export type SellGuide = {
  slug: string;
  /** Held back: no page, no links, not in the sitemap. Remove to publish. */
  draft?: true;
  /** Link text in the footer and between guides. */
  label: string;
  /** One line under the label where guides are listed. */
  summary: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  intro: string;
  photo: Photo;
  whatsapp: string;
  pointsTitle: string;
  points: { title: string; body: string }[];
  documentsTitle: string;
  documentsIntro: string;
  documents: string[];
  questions: { q: string; a: string }[];
};

const charges = {
  q: "What will the sale cost me?",
  a: "You pay us no agency fee or commission, and we pay for our own title checks and inspection. A sale can also involve government charges and tax. Before you accept an offer, ask us to go through each charge with you and who pays it.",
};

const allGuides: SellGuide[] = [
  {
    slug: "abuja",
    label: "Sell in Abuja",
    summary: "AGIS searches, ground rent and the Minister’s consent.",
    metaTitle: "Sell your house in Abuja for cash",
    description:
      "Sell your Abuja home directly to Pasturelands. We check the title at AGIS, make a written cash offer and aim to pay within weeks. No agency fee.",
    eyebrow: "Sell in Abuja",
    title: "Sell your Abuja home without waiting for a buyer.",
    intro:
      "We buy flats, terraces, duplexes and bungalows in the FCT directly from their owners. We check the title at AGIS, make you a written cash offer and aim to pay within weeks.",
    photo: photos.guideAbuja,
    whatsapp: "Hello Pasturelands, I’d like to talk about selling my home in Abuja.",
    pointsTitle: "What matters when you sell in Abuja.",
    points: [
      {
        title: "Your title is on record at AGIS",
        body: "Land records for the FCT are kept by Abuja Geographic Information Systems (AGIS). Our lawyer searches them to confirm the owner, the plot and anything owed on it.",
      },
      {
        title: "Ground rent should be up to date",
        body: "Unpaid ground rent and other bills show up in the search and need to be cleared for a sale to be registered. The FCT has revoked titles over long-unpaid ground rent, so find out what you owe early, even if you don’t sell to us.",
      },
      {
        title: "The Minister gives consent",
        body: "In the states, the Governor consents to a sale of titled land. In the FCT, the Minister does. If you bought your home and never got that consent, tell us at the start, because it can add time.",
      },
    ],
    documentsTitle: "Papers to look for.",
    documentsIntro: "Send what you have. You don’t need all of these to ask for an offer.",
    documents: [
      "Certificate of Occupancy (C of O) or Right of Occupancy letter",
      "Deed of Assignment, if you bought from someone else",
      "Survey plan or title deed plan",
      "Ground rent bills and receipts",
      "Building plan approval, if you have it",
      "ID for every owner",
    ],
    questions: [
      {
        q: "Which parts of Abuja do you buy in?",
        a: "Send us any home in the FCT. We look at each one on its own location, condition and documents, and we’ll tell you plainly if it isn’t one we can buy.",
      },
      {
        q: "My house is in an estate and the C of O isn’t in my name. Can I sell?",
        a: "Possibly. Many estate homes sit on a title in the developer’s name, and each owner has only an allocation letter or a sale agreement. Send us what you were given. Our lawyer will look at the developer’s title and we’ll tell you whether we can buy.",
      },
      {
        q: "Do I have to clear my ground rent before I contact you?",
        a: "No. Contact us first and tell us what you think is owed. The title search will show the exact position, and we can talk about how to deal with it.",
      },
      charges,
    ],
  },
  {
    slug: "lagos",
    // On hold until the founders' lawyer confirms whether LASRERA registration is needed.
    draft: true,
    label: "Sell in Lagos",
    summary: "Governor’s Consent, family land and federal titles.",
    metaTitle: "Sell your house in Lagos for cash",
    description:
      "Sell your Lagos home directly to Pasturelands. We check the title at the Lands Registry, make a written cash offer and aim to pay within weeks. No agency fee.",
    eyebrow: "Sell in Lagos",
    title: "Sell your Lagos home directly, with no agent in between.",
    intro:
      "Tell us about your flat, terrace, duplex or bungalow. We check the title at the Lands Registry, make you a written cash offer and aim to pay within weeks.",
    photo: photos.guideLagos,
    whatsapp: "Hello Pasturelands, I’d like to talk about selling my home in Lagos.",
    pointsTitle: "What matters when you sell in Lagos.",
    points: [
      {
        title: "Governor’s Consent",
        body: "When a home with a state title changes hands, the law asks for the Governor’s consent to that sale. Many owners bought without it. That doesn’t rule out a sale, but it can affect the time and the price, so tell us what you hold.",
      },
      {
        title: "Family land, excision and gazette",
        body: "Some land was released by the government to the families who first held it. The release is called an excision and is published in a gazette. If your land came from a family, we check that the release covers your plot and that the right people signed.",
      },
      {
        title: "State or federal title",
        body: "Some Lagos land, including parts of Ikoyi, has a federal title, which is recorded separately from state titles. We find out which one you have, so the search looks in the right place.",
      },
    ],
    documentsTitle: "Papers to look for.",
    documentsIntro: "Send what you have. You don’t need all of these to ask for an offer.",
    documents: [
      "Certificate of Occupancy (C of O) or Governor’s Consent",
      "Deed of Assignment and receipts from when you bought",
      "Registered survey plan",
      "Excision or gazette details, for family land",
      "Land Use Charge bills and receipts",
      "ID for every owner",
    ],
    questions: [
      {
        q: "Which parts of Lagos do you buy in?",
        a: "Send us any home in Lagos State. We look at each one on its own location, condition and documents, and we’ll tell you plainly if it isn’t one we can buy.",
      },
      {
        q: "I only have a Deed of Assignment. Can I sell?",
        a: "Tell us anyway. Many Lagos homes are held this way. We’ll look at your documents and tell you whether we can buy, and what it would take.",
      },
      {
        q: "Can I sell if a tenant lives there?",
        a: "You can ask for an offer with a tenant in place. Tell us on the form, and have the tenancy agreement ready. We’ll need to agree with you what happens to the tenancy before the sale completes.",
      },
      charges,
    ],
  },
  {
    slug: "from-abroad",
    label: "Sell from abroad",
    summary: "Signing, inspections and checking us from where you live.",
    metaTitle: "Sell your house in Nigeria from abroad",
    description:
      "Live in the UK, US, Canada or elsewhere and own a home in Abuja or Lagos? Sell it directly to Pasturelands by WhatsApp, phone and email. No agency fee.",
    eyebrow: "Sell from abroad",
    title: "Sell your home in Nigeria from where you live now.",
    intro:
      "You own a home in Abuja or Lagos but can’t be there to manage a sale. Deal with us by WhatsApp, phone and email. We visit the home, check the title and make you a written cash offer.",
    photo: photos.guideAbroad,
    whatsapp: "Hello Pasturelands, I live outside Nigeria and I’d like to talk about selling my home.",
    pointsTitle: "How a sale works when you’re not there.",
    points: [
      {
        title: "Signing the documents",
        body: "Documents can be notarised where you live, or signed in Nigeria by someone you appoint under a registered power of attorney. Our lawyer will confirm what your case needs, so ask us before you pay a notary.",
      },
      {
        title: "Choosing who acts for you",
        body: "A power of attorney lets another person deal with your property. Give it only to someone you trust, limit it to this one sale, and ask your own lawyer to read it before you sign.",
      },
      {
        title: "Checking that we’re real",
        body: `Be careful with anyone who asks for your title documents, including us. Look up ${site.legalName} (${site.rcNumber}) on the Corporate Affairs Commission’s public search, call us, and ask your lawyer to speak to ours. We never charge you for an offer.`,
      },
    ],
    documentsTitle: "What to have ready.",
    documentsIntro: "Clear photos or scans are fine to start with. Keep the originals safe.",
    documents: [
      "Copies of your title documents",
      "Your passport or other ID, and ID for any other owner",
      "Any power of attorney you’ve already signed",
      "The name of someone who can open the home for us",
      "The tenancy agreement, if someone rents it",
      "Recent bills for the property",
    ],
    questions: [
      {
        q: "Do I have to travel to Nigeria?",
        a: "Often you won’t need to. Most of it can be done by WhatsApp, phone and email, and documents can be signed through a power of attorney or notarised where you live. If your case needs you there in person, we’ll tell you early.",
      },
      {
        q: "Who will show you the home?",
        a: "Someone you choose, such as a relative, a caretaker or your tenant. They only need to open the home for us. They can’t agree a price or sign anything unless you’ve given them that power.",
      },
      {
        q: "How will I be paid?",
        a: "We pay once every owner has signed and our lawyer has signed off. Agree the account, the currency and the timing with us in writing before you sign. If you plan to move the money out of Nigeria, ask your bank about its rules first.",
      },
      {
        q: "Will I owe tax?",
        a: "Possibly. Nigeria’s tax rules changed in January 2026, and the country you live in may tax the sale too. Speak to a tax adviser who knows both before you accept an offer.",
      },
    ],
  },
  {
    slug: "inherited-home",
    label: "Sell an inherited home",
    summary: "Probate, family agreement and who has to sign.",
    metaTitle: "Sell an inherited house in Nigeria",
    description:
      "Selling a family or inherited home in Abuja or Lagos? See who has to sign and which papers you need, then get a written cash offer with no agency fee.",
    eyebrow: "Sell an inherited home",
    title: "Sell an inherited home, with everyone in agreement.",
    intro:
      "When several people share a home, the sale has to work for all of them. We check who needs to sign, make one written cash offer, and pay only when each of them has signed.",
    photo: photos.guideInherited,
    whatsapp: "Hello Pasturelands, I’d like to talk about selling an inherited home.",
    pointsTitle: "Settle these before you sell.",
    points: [
      {
        title: "Who has the right to sell",
        body: "If there is a will, the executors act once the court grants probate. If there isn’t, the family usually applies for letters of administration, and the administrators act. A home still in the name of someone who has died usually can’t be sold until one of these is in place.",
      },
      {
        title: "Family property",
        body: "Some homes belong to the family as a whole under customary law. Selling one usually needs the head of the family and its principal members to agree. If one person sells alone, a court can set the sale aside.",
      },
      {
        title: "Disagreements",
        body: "If someone in the family doesn’t want to sell, tell us. We won’t buy around them. It’s better to settle it first than to have the sale challenged later.",
      },
    ],
    documentsTitle: "Papers to look for.",
    documentsIntro: "Send what you have. If something is missing, tell us and we’ll explain why it matters.",
    documents: [
      "The death certificate",
      "The will and grant of probate, or letters of administration",
      "The title documents, even if they’re in the late owner’s name",
      "Names and contact details for everyone with a share",
      "ID for each person who has to sign",
      "Any written family agreement to sell",
    ],
    questions: [
      {
        q: "We don’t have probate yet. Can we still talk to you?",
        a: "Yes. You can tell us about the home now. We can’t complete the sale or pay until the right people have the legal authority to sign, so it’s worth starting that process early with a lawyer.",
      },
      {
        q: "Some of us live abroad. Is that a problem?",
        a: "No. They can sign through a registered power of attorney or in front of a notary where they live. Our lawyer will confirm what each person needs.",
      },
      {
        q: "How is the money shared?",
        a: "That is for the family and the executors or administrators to decide, and we can’t advise on it. Agree the shares in writing, with the estate’s lawyer, before the sale completes.",
      },
      {
        q: "The house is old and needs work. Will you still look at it?",
        a: "Yes. We buy homes in any condition. You don’t need to repair or clear it before you ask for an offer.",
      },
    ],
  },
];

/** Published guides only. */
export const sellGuides = allGuides.filter((g) => !g.draft);

export function getSellGuide(slug: string) {
  return sellGuides.find((g) => g.slug === slug);
}
