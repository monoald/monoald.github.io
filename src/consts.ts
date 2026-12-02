
export const SITE_TITLE = "MonoAld";
export const SITE_DESCRIPTION =
  "Carlos S. Aldazosa, Senior Shopify Developer & Frontend Team Lead. Liquid, JavaScript and mobile-first storefront features, A/B tested with Intelligems.";

export type Experiment = {
  name: string;
  area: string;
  metric: string;
  control: number;
  variant: number;
  unit: "%" | "$";
  lift: string;
  problem: string;
};

export const experiments: Experiment[] = [
  { name: "Subscription widget", area: "Checkout", metric: "Subscription take rate", control: 1.85, variant: 5.3, unit: "%", lift: "2.9x", problem: "Shoppers weren't choosing subscriptions at checkout." },
  { name: "Product section redesign", area: "Product page", metric: "Average order value", control: 76.69, variant: 92.41, unit: "$", lift: "+20.5%", problem: "Only 30% of mobile visitors reached the product section." },
  { name: "Lab results widget", area: "Product page", metric: "Conversion rate", control: 3.69, variant: 4.26, unit: "%", lift: "+15.3%", problem: "Shoppers needed proof the products are clean." },
  { name: "Subscription upgrade", area: "Side cart", metric: "Subscription revenue per visitor", control: 0.26, variant: 0.37, unit: "$", lift: "+40.5%", problem: "The cart had no way to upgrade to a subscription." },
];


export const CONTACT_URL = "https://www.linkedin.com/in/carlos-s-aldazosa/";

export const proof = [
  { value: "2.9x", label: "subscription take rate" },
  { value: "+20.5%", label: "average order value" },
  { value: "+15.3%", label: "conversion rate" },
  { value: "$827K+", label: "promo revenue supported" },
  { value: "40+", label: "A/B tests shipped" },
];

export const process = [
  { title: "Research", text: "Mobile heatmaps, analytics and funnel data show where buyers drop off." },
  { title: "Hypothesis", text: "One clear bet per test, tied to profit, not vanity metrics." },
  { title: "Build & test", text: "I build it from the Figma design in Liquid and JS, mobile-first, and run it in Intelligems." },
  { title: "Ship & learn", text: "Winners go live to 100% of traffic; losers shape the next test." },
];

export const services = [
  { title: "New features, end to end", text: "Custom sections, templates and custom apps, from the Figma file to production." },
  { title: "Product pages & sections", text: "Layouts, offers and quantity tiers that turn mobile visits into orders." },
  { title: "Cart drawer & checkout", text: "Upsells, subscription upgrades and dynamic UI where the money is decided." },
  { title: "Subscriptions & AOV", text: "More subscribers and bigger orders without hurting margin." },
  { title: "A/B tests that ship", text: "A/B/n tests built in Liquid and JS and run in Intelligems; winners go live." },
  { title: "Tracking you can trust", text: "Server-side GA4 and cohort tools, so every decision rests on clean data." },
];

export const faq = [
  {
    q: "You're in LATAM. How does that work with a US team?",
    a: "I'm in UTC-4, the same as US Eastern for most of the year, and I've worked remotely with US teams since 2021.",
  },
  {
    q: "Do you only build, or also decide what to test?",
    a: "Both. I do the research, propose the tests, build them and analyze the results.",
  },
  {
    q: "What do you need from us to start?",
    a: "Access to the store, analytics and your testing tool. I start with an audit of your top pages and tracking.",
  },
  {
    q: "Which platforms do you work with?",
    a: "Mainly Shopify: themes, sections and checkout in Liquid, vanilla JS and CSS. Also headless with Next.js and Hydrogen, plus WooCommerce.",
  },
  {
    q: "How do you work with a remote team?",
    a: "Async by default: structured scopes, written updates, and blockers raised the same day.",
  },
];

export type Tool = { name: string; icon: string; color: string };

export const toolGroups: { title: string; tools: Tool[] }[] = [
  {
    title: "Experimentation & Analytics",
    tools: [
      { name: "Intelligems", icon: "Intelligems", color: "#3b82f6" },
      { name: "GA4", icon: "GA4", color: "#E37400" },
      { name: "heatmap.com", icon: "Heatmap", color: "#079455" },
    ],
  },
  {
    title: "Commerce",
    tools: [
      { name: "Shopify", icon: "Shopify", color: "#95BF47" },
      { name: "Liquid", icon: "Liquid", color: "#95BF47" },
      { name: "Hydrogen", icon: "Hydrogen", color: "#6864e8" },
      { name: "WooCommerce", icon: "WooCommerce", color: "#A46497" },
    ],
  },
  {
    title: "Engineering",
    tools: [
      { name: "JavaScript", icon: "JavaScript", color: "#F0DB4F" },
      { name: "CSS", icon: "CSS", color: "#30A9DC" },
      { name: "Figma", icon: "Figma", color: "#A95FFF" },
      { name: "TypeScript", icon: "TypeScript", color: "#3178C6" },
      { name: "React", icon: "React", color: "#00D8FF" },
      { name: "Next.js", icon: "Next", color: "#FAFAFA" },
      { name: "Node.js", icon: "NodeJS", color: "#539E43" },
      { name: "GraphQL", icon: "GraphQL", color: "#F6009C" },
      { name: "Tailwind", icon: "Tailwind", color: "#17BAB8" },
      { name: "Git", icon: "Git", color: "#DE4C36" },
    ],
  },
];
