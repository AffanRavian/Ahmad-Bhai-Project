import { areas } from "./areas.ts";
import { business } from "./business.ts";
import type { PageMeta, Placeholder } from "./types";

export const servicesPage = {
  meta: {
    title: "Repair and installation services in Jeddah",
    description:
      "AC repair and installation, fridge repair, washing machine repair and annual service contracts in Jeddah. All brands.",
  } satisfies PageMeta,
  heading: "Our services",
  intro: "AC, fridge and washing machine repair, AC installation, and annual service contracts.",
  repairs: "Something is broken",
  planned: "Nothing is broken yet",
  notSure: {
    heading: "Not sure which one you need?",
    text: "Answer two short questions and we'll match your problem to a service.",
    link: "Start with the problem",
  },
};

export const areasPage = {
  meta: {
    title: "Areas we cover in Jeddah",
    description:
      "Ali Cooling Center works in Al Faisaliyyah, Ash Shati and Ar Rawdah, in Jeddah. See what to tell us about your address.",
  } satisfies PageMeta,
  heading: "Areas we cover in Jeddah",
  intro: "We work in three areas. If yours is on the list, tell us its name when you get in touch.",
  listLabel: "Areas",
  address: {
    heading: "Help the technician find you",
    items: [
      "The area and street name",
      "The building number, floor and flat",
      "A landmark nearby, such as a mosque, school or shop",
      "Or your location, shared in WhatsApp",
    ],
  },
  elsewhere: {
    heading: "Your area isn't here?",
    text: "Ask before you book. Send us the name of your area and we'll tell you if we can come.",
  },
};

export const aboutPage = {
  meta: {
    title: "About us",
    description:
      "Ali Cooling Center repairs ACs, fridges and washing machines in Jeddah, all brands, with 15+ years of experience.",
  } satisfies PageMeta,
  heading: `About ${business.name}`,
  intro:
    "We repair ACs, fridges and washing machines, install AC units, and offer annual service contracts.",
  factsHeading: "The business in brief",
  facts: [
    { term: "Experience", text: `${business.yearsOfExperience} years` },
    { term: "Brands", text: "We repair all of them" },
    {
      term: "Where we work",
      text: [...areas.map(({ name }) => name), business.city].join(", "),
    },
  ],
};

export const faqPage = {
  meta: {
    title: "Questions about repairs, brands and areas",
    description:
      "Answers about AC, fridge and washing machine repair in Jeddah: brands, areas, installation, and what to tell us when you call.",
  } satisfies PageMeta,
  heading: "Questions people ask",
  intro: "If yours isn't here, call or send it on WhatsApp.",
};

export const contactPage = {
  meta: {
    title: "Contact us in Jeddah",
    description:
      "Call, WhatsApp or email Ali Cooling Center about an AC, fridge or washing machine repair in Jeddah.",
  } satisfies PageMeta,
  heading: "Contact us",
  intro: "Call, send a WhatsApp message or email, or use the form below.",
  labels: {
    phone: "Phone",
    whatsapp: "WhatsApp",
    email: "Email",
    address: "Address",
    workingHours: "Working hours",
  },
  map: {
    heading: "Map",
    text: "The map comes from Google, so it loads only if you ask for it.",
    button: "Show the map",
    title: "Google map of",
  },
};

export const notFoundPage = {
  title: "Page not found",
  heading: "This page isn't here",
  intro: "The address may be mistyped, or the page may have moved. One of these should help.",
  homeLink: "Go to the home page",
  servicesHeading: "Or go straight to a service",
};

export const privacyPage = {
  meta: {
    title: "Privacy",
    description:
      "What Ali Cooling Center does with the details you send through this website, and what the site does not collect.",
  } satisfies PageMeta,
  heading: "Privacy",
  intro: "What happens to the details you give us on this website.",
  /** Delete `isPlaceholder` once the owner has checked the page. The notice then disappears. */
  draft: {
    heading: "Draft: the owner must check this page before launch",
    items: [
      "How long are request emails kept, and who can read them?",
      "Which company provides the email account?",
      "How should someone ask to see or delete their details?",
    ],
    isPlaceholder: true,
  } as Placeholder & { heading: string; items: string[] },
  sections: [
    {
      heading: "When you request a repair",
      paragraphs: [
        "The form asks for your name, phone number, the service you need, your area and a description of the problem. You can also add a preferred time.",
        "When you press send, the website emails these details to us so that we can contact you and arrange a visit. The website does not keep its own copy of your request.",
        "To stop spam, the server remembers the internet address a request came from for up to one hour. So that the same request is not emailed twice, it also keeps a code made from the request for ten minutes. The request cannot be read from the code. Both are kept in memory only.",
      ],
    },
    {
      heading: "If you choose WhatsApp",
      paragraphs: [
        "After you send a request, or if sending fails, a button lets you send the same details on WhatsApp. The website only opens WhatsApp with the message written for you. Nothing is sent until you press send there.",
        "Messages in WhatsApp are handled by WhatsApp under its own privacy policy.",
      ],
    },
    {
      heading: "If you open the map",
      paragraphs: [
        "The map on the contact page comes from Google. It loads only when you press the button, and Google then receives your internet address, as it would on its own site.",
      ],
    },
    {
      heading: "What this site does not do",
      paragraphs: ["It has no advertising, no visitor tracking, no cookies and no accounts."],
    },
    {
      heading: "Asking about your details",
      paragraphs: ["Use the phone number or email address on the contact page."],
    },
  ],
};
