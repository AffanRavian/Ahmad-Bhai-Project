/** The most characters each answer can have. */
export const limits = { name: 80, phone: 30, otherArea: 80, problem: 600, preferredTime: 100 };

const tooLong = (max: number) => `Keep this under ${max + 1} characters.`;

export const bookingText = {
  heading: "Request a repair",
  intro: "Send this form and we'll contact you to arrange a visit.",
  talkInstead: "Rather talk to someone?",

  fields: {
    name: { label: "Your name" },
    phone: { label: "Saudi mobile number", hint: "Starting with 05, 5 or +966" },
    service: { label: "Service", choose: "Choose a service", notSure: "I'm not sure" },
    area: { label: "Area in Jeddah", choose: "Choose your area", other: "Other" },
    otherArea: { label: "Name of your area", hint: "We'll tell you if we can come." },
    problem: { label: "What is the problem?", hint: "Say what you see, hear or smell." },
    preferredTime: {
      label: "Preferred time (optional)",
      hint: "For example, Sunday after 5 pm. This is a request, not a confirmed appointment.",
    },
  },
  errors: {
    name: { missing: "Enter your name.", tooLong: tooLong(limits.name) },
    phone: "Enter a Saudi mobile number, such as 05 followed by 8 digits.",
    service: "Choose a service, or \u201cI'm not sure\u201d.",
    area: "Choose your area, or \u201cOther\u201d.",
    otherArea: { missing: "Enter the name of your area.", tooLong: tooLong(limits.otherArea) },
    problem: {
      missing: "Tell us what is wrong. A few words are enough.",
      tooLong: tooLong(limits.problem),
    },
    preferredTime: tooLong(limits.preferredTime),
  },

  privacy: "We use these details to answer your request.",
  privacyLink: "How we handle your details",
  submit: "Send request",
  sending: "Sending\u2026",
  needsJavaScript: "This form needs JavaScript. Please call or use WhatsApp instead.",
  /** Hidden from people. Only automatic form fillers answer it. */
  trap: "Leave this empty",

  sent: {
    heading: "Your request has been sent",
    contact: (phone: string) => `We'll contact you on ${phone} to arrange a visit.`,
    preferredTime: "Your preferred time is not confirmed until we agree it with you.",
    whatsapp: "Send it on WhatsApp too",
    whatsappNote:
      "This opens WhatsApp with the same details already written. Nothing goes out until you press send there.",
    again: "Make another request",
  },
  failed: {
    email: {
      heading: "We couldn't confirm that your request was sent",
      text: "Your answers are still here. Try again, or reach us another way.",
    },
    limit: {
      heading: "Your request was not sent",
      text: "This form has had several requests in a short time. Your answers are still here. Try again later, or reach us another way.",
    },
    whatsapp: "Send it on WhatsApp",
  },
};

/** The request as the owner reads it, by email or on WhatsApp. */
export const requestText = {
  heading: "Repair request",
  labels: {
    name: "Name",
    phone: "Phone",
    service: "Service",
    area: "Area",
    problem: "Problem",
    preferredTime: "Preferred time (not confirmed)",
  },
  call: "Call the customer",
  openWhatsApp: "Open a WhatsApp chat with the customer",
  origin: (time: string) => `Sent from the website form on ${time}, Jeddah time.`,
};
