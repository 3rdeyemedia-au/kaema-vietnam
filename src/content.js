// All words and contact details shared between pages live here.
export const COMPANY = "Pontos Company Limited";
export const EMAIL = "sales@pontos.vn";
export const PHONE = "+84 XXX XXX XXX"; // placeholder: put the real number here...
export const PHONE_HREF = ""; // ...and here, as "tel:+84...", to make it a link everywhere
export const SITE = "www.pontos.vn";

// the menu, in order
export const PAGES = [
  { id: "home", name: "Home", href: "/" },
  { id: "about", name: "About us", href: "/about/" },
  { id: "what", name: "What we do", href: "/what-we-do/" },
  { id: "contact", name: "Let's connect", href: "/contact-us/" },
];

export const ABOUT = {
  intro: "Pontos is a Vietnam-based import and export company connecting manufacturers, suppliers and distributors across international markets.",
  focus: "Our focus is on sourcing quality international products for the Vietnamese market while connecting overseas distributors with manufacturers and products made in Vietnam.",
  network: "Through our international supply network, we aim to provide competitive sourcing solutions, reliable supply and long-term commercial partnerships.",
};
export const VISION = "To be the most trusted supply partner connecting Vietnam with the world.";
export const MISSION = "To provide distributors with consistent, quality products at competitive prices, with end-to-end support from sourcing through to delivery.";
export const CONNECT = "Whether you are an international manufacturer looking to enter new markets or a distributor seeking quality products and reliable supply opportunities, we welcome the opportunity to work together.";

export const IMPORT = "Sourcing quality international products for distribution across Vietnam.";
export const EXPORT = "Connecting overseas distributors with Vietnamese manufacturers and locally produced goods.";
export const SOURCING = "Identifying international sourcing opportunities and tailored supply solutions based on market demand and distributor requirements.";

export const STRIP = ["Import", "Export", "Global sourcing", "Reliable supply"];

// "Making the complex simple": the five things Pontos coordinates, stacked like containers on a wharf
export const STEPS = [
  {
    name: "Suppliers", title: "Supplier relationships", tone: "blue",
    line: "One point of contact between you and the maker.",
    items: ["International manufacturers entering Vietnam", "Vietnamese manufacturers selling overseas", "Long-term commercial partnerships"],
  },
  {
    name: "Quality", title: "Quality assurance", tone: "navy",
    line: "The same standard, order after order.",
    items: ["Manufacturers committed to consistent product quality", "Suppliers who work with integrity and transparency", "Product requirements agreed before an order is placed"],
  },
  {
    name: "Compliance", title: "Regulatory compliance", tone: "orange",
    line: "The rules at both ends, worked through early.",
    items: ["Import and export requirements", "Product documents and labelling", "Customs paperwork"],
  },
  {
    name: "Logistics", title: "Logistics", tone: "blue",
    line: "Goods moving, and everyone kept informed.",
    items: ["Freight in and out of Vietnam", "Shipments planned around distributor demand", "Coordination between supplier, carrier and buyer"],
  },
  {
    name: "Delivery", title: "Delivery", tone: "navy",
    line: "Support that lasts until the goods arrive.",
    items: ["Delivery to distributors across Vietnam", "Delivery to overseas distributors", "Reliable supply on repeat orders"],
  },
];

export const CONNECTS = [
  { name: "International manufacturers", line: "Looking to enter the Vietnamese market." },
  { name: "Vietnamese manufacturers", line: "Ready to reach distributors overseas." },
  { name: "Distributors in Vietnam", line: "Seeking quality international products." },
  { name: "Overseas distributors", line: "Looking for products made in Vietnam." },
];

export const VALUES = [
  { title: "Reliable supply", body: "A commitment to dependable supply chains and long-term commercial partnerships." },
  { title: "Quality assurance", body: "Working with manufacturers and suppliers committed to consistent product quality." },
  { title: "Ethical sourcing", body: "Conducting business with integrity, transparency and accountability." },
];

export const MARKET = [
  { label: "Population", pre: "", n: "102.3", post: "M" },
  { label: "Total retail sales", pre: "$", n: "270", post: "B" },
  { label: "Total import-export trade", pre: "$", n: "930", post: "B" },
  { label: "Food retail sales", pre: "$", n: "71.5", post: "B" },
];
export const MARKET_NOTE = "2025 market data, in US dollars. National Statistics Office of Vietnam and relevant industry sources.";
