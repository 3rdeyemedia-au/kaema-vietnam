// Words for the inner pages.
import { IMPORT, EXPORT, SOURCING, STEPS } from "./content.js";

export const NAME_STORY = [
  "The name Pontos originates from the ancient Greek word for \"the sea\".",
  "For thousands of years, the sea has connected civilisations, cultures and markets through international trade.",
  "The name reflects our company's identity and purpose: connecting Vietnam with the world through trade, global sourcing and international partnerships.",
  "Pontos represents connection, opportunity, movement and the exchange of goods across borders.",
];

export const WORK = [
  {
    id: "import", name: "Import", line: IMPORT,
    items: [
      { title: "For distributors in Vietnam", body: "Consistent, quality products from international manufacturers, at competitive prices." },
      { title: "For international manufacturers", body: "A Vietnam-based partner to help bring your products to this market." },
    ],
  },
  {
    id: "export", name: "Export", line: EXPORT,
    items: [
      { title: "For overseas distributors", body: "A direct line to manufacturers and products made in Vietnam, with one company coordinating the supply." },
      { title: "For Vietnamese manufacturers", body: "Introductions to distributors in international markets who are looking for what you make." },
    ],
  },
  {
    id: "sourcing", name: "Sourcing", line: SOURCING,
    items: [
      { title: "Led by market demand", body: "We look for products that the market is asking for, then find the manufacturers to supply them." },
      { title: "Shaped by your requirements", body: "Tell us the product, quality, volume and price you need. We build the supply solution around it." },
    ],
  },
  {
    id: "support", name: "Support", line: "International trade comes with challenges. Our approach is to simplify the process by coordinating all five parts of it.",
    items: STEPS.map((s) => ({ title: s.title, body: s.line })),
  },
];

export const LEGAL_DATE = "16 December 2026";

export const PRIVACY = {
  title: "Privacy policy",
  intro: "This policy explains what personal data Pontos Company Limited collects, why we collect it and what your choices are. We handle personal data in line with Vietnam's Law on Personal Data Protection (Law No. 91/2025/QH15) and the decrees that guide it.",
  parts: [
    ["What we collect", ["We collect the details you choose to give us when you email, call, message or meet us. This usually means your name, company, country, email address, phone number, how you prefer to be contacted and what your message says.", "If we go on to do business together, we may also collect details we need for orders, delivery, accounts and compliance.", "Please do not send us sensitive personal data, such as health details, unless we ask for it and you agree."]],
    ["How we collect it", ["The enquiry forms on this website do not send or store anything themselves. They open a message in your own email app with your details filled in. We receive your details only when you press send there.", "If you contact us on Zalo or WhatsApp, those services also handle your data under their own policies.", "We may also receive business contact details from manufacturers, suppliers, distributors and industry contacts, or from public sources such as company websites."]],
    ["Why we use it", ["We use personal data to:", ["answer your enquiry and prepare a proposal", "source and supply products, and manage our business relationships", "meet legal, tax, customs and product compliance obligations", "send you news about our services, where you have agreed"], "You can withdraw your consent, or ask us to stop sending marketing messages, at any time."]],
    ["Who we share it with", ["We do not sell personal data. We share it only where it is needed for the purposes above, for example with manufacturers, suppliers and distributors, freight, customs and warehouse providers, IT and email providers, professional advisers, or government agencies where the law requires it."]],
    ["Data sent outside Vietnam", ["We work with international businesses, so your details may be shared with partners or service providers in other countries. When that happens, we follow the rules in Vietnamese law for transferring personal data across borders."]],
    ["Cookies and website data", ["This website does not set advertising or analytics cookies. It keeps one small note in your browser, until you close the tab, so the opening animation is shorter when you return to the home page.", "Our web host may keep standard server logs, such as IP address, browser type and pages visited, for security. The site loads its fonts from Google Fonts, so Google receives your IP address when the fonts load."]],
    ["How we keep it safe", ["We take reasonable steps to protect personal data from misuse, loss and unauthorised access. When we no longer need it, and the law does not require us to keep it, we delete it or remove the details that identify you.", "No email or internet service is completely secure, so please take care with what you send."]],
    ["Your rights", ["You can ask to see the personal data we hold about you, and ask us to correct or delete it. Contact us using the details below. We may need to confirm who you are first. If we cannot do what you ask, we will tell you why."]],
    ["Questions and complaints", ["If you have a question or a complaint about your personal data, please contact us first so we can look into it. You can also raise a complaint with the responsible authority in Vietnam."]],
    ["Changes to this policy", ["We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated."]],
  ],
};

export const TERMS = {
  title: "Terms and conditions",
  intro: "These terms apply when you use this website. By using it, you agree to them. If you do not agree, please do not use the website.",
  parts: [
    ["About these terms", ["In these terms, \"Pontos\", \"we\" and \"us\" mean Pontos Company Limited, a company based in Vietnam."]],
    ["General information only", ["The content on this website is general information about our services and the Vietnamese market. It is not legal, tax, customs, financial or regulatory advice, and it does not take your situation into account.", "Market figures are approximate and may change. Please get advice for your own circumstances before you act on anything here."]],
    ["Enquiries and services", ["Sending us an enquiry does not create a contract, and we may decline an enquiry. Any services, distribution or supply of products are covered by a separate written agreement between us. If that agreement and these terms differ, the agreement applies."]],
    ["Intellectual property", ["The Pontos name and logo, and the text, images, film and design of this website, belong to us or are used with permission.", "You may view and share links to this website. You may not copy, change or use its content for commercial purposes without our written permission."]],
    ["Using the website", ["You agree not to:", ["break any law or infringe anyone's rights when using the website", "try to gain unauthorised access to it, or interfere with how it works", "send us false or misleading information, or harmful code"]]],
    ["Links to other websites", ["Links to other websites are there for convenience. We do not control those sites and are not responsible for their content."]],
    ["Availability", ["We aim to keep the website accurate and online, but we cannot promise that it will always be available, complete or free of errors. We may change or remove any part of it at any time."]],
    ["Our liability", ["Nothing in these terms excludes or limits any liability or right that cannot be excluded or limited by law.", "Subject to that, and as far as the law allows, we are not liable for loss or damage that comes from using this website or relying on its content."]],
    ["Privacy", ["Our privacy policy explains how we handle personal data."]],
    ["Governing law", ["These terms are governed by the laws of Vietnam, and the courts of Vietnam have jurisdiction over any dispute about them."]],
    ["Changes to these terms", ["We may update these terms from time to time. The version on this page applies from the date shown above."]],
  ],
};
