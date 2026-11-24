import colorsKitLogo from "./icons/colors-kit-logo.svg";
import paletaLogo from "./icons/paleta.webp";
import honoLogo from "./icons/hono.svg";
import berlinLogo from "./images/berlin.png";

export const SITE_TITLE = "MonoAld";
export const SITE_DESCRIPTION =
  "Carlos S. Aldazosa, Growth Engineer & Frontend Team Lead. A/B testing, CRO and subscription growth for Shopify and DTC brands.";

export const stack = [
  {
    name: "HTML",
    color: "#EF652A",
  },
  {
    name: "CSS",
    color: "#30A9DC",
  },
  {
    name: "JavaScript",
    color: "#F0DB4F",
  },
  {
    name: "TypeScript",
    color: "#3178C6",
  },
  {
    name: "Tailwind",
    color: "#17BAB8",
  },
  {
    name: "React",
    color: "#00D8FF",
  },
  {
    name: "Redux",
    color: "#764ABC",
  },
  {
    name: "Next",
    color: "#FAFAFA",
  },
  {
    name: "Astro",
    color: "#FAFAFA",
  },
  {
    name: "NodeJS",
    color: "#539E43",
  },
  {
    name: "ExpressJS",
    color: "#FAFAFA",
  },
  {
    name: "GraphQL",
    color: "#F6009C",
  },
  {
    name: "Hono",
    color: "#FD5A11",
  },
  {
    name: "Shopify",
    color: "#51ed45",
  },
  {
    name: "Hydrogen",
    color: "#6864e8",
  },
  {
    name: "Deno",
    color: "#FAFAFA",
  },
  {
    name: "Jasmine",
    color: "#8A4182",
  },
  {
    name: "Jest",
    color: "#99425B",
  },
  {
    name: "Testing Library",
    color: "#DC312F",
  },
  {
    name: "Git",
    color: "#DE4C36",
  },
  {
    name: "Linux",
    color: "#DFAF22",
  },
  {
    name: "VS Code",
    color: "#3DA9F2",
  },
  {
    name: "Figma",
    color: "#A95FFF",
  },
];

export const projects = [
  {
    name: "Berlin",
    description:
      'AI generative web app that converts <b style="color: var(--brand-light);">Images to code</b>, offering a freemium subscription that provides 8 free credits per month to every user. The code generation is made by ChatGPT using the OpenAI API.',
    image: berlinLogo,
    url: "https://berlin-ai.vercel.app/",
  },
  {
    name: "Colors Kit",
    description:
      '<b style="color: var(--brand-light);">Npm package</b> for color manipulation in formats like CMYK, RGB, etc. With it, you can convert a color between formats, simulate color blindness, generate all sorts of palettes, image color extraction, and more.',
    image: colorsKitLogo,
    url: "/colors-kit-docs",
  },
  {
    name: "Oauth Providers",
    description:
      'A light, simple and easy to use third party <b style="color: var(--brand-light);">Hono</b> middleware for <b style="color: var(--brand-light);">OAuth 2.0</b> authentication with providers like Facebook, Github, Google, X, etc. Part of the <b style="color: var(--brand-light);">official</b> Hono middlewares.',
    image: honoLogo,
    url: "https://github.com/honojs/middleware/tree/main/packages/oauth-providers",
  },
  {
    name: "Paleta",
    description:
      'A <b style="color: var(--brand-light);">Web App</b> to craft stunning color palettes, simulate color blindness for accessibility, create eye-catching gradients and animations, and save your favorites for easy access. Plus, add a personal touch with font icon creation.',
    image: paletaLogo,
    url: "https://paleta-v3.vercel.app/",
  },
];

export type Experiment = {
  name: string;
  area: string;
  metric: string;
  control: number;
  variant: number;
  unit: "%" | "$";
  lift: string;
};

export const experiments: Experiment[] = [
  { name: "Subscription widget", area: "Checkout", metric: "Subscription take rate", control: 1.85, variant: 5.3, unit: "%", lift: "2.9x" },
  { name: "Product section redesign", area: "Product page", metric: "Average order value", control: 76.69, variant: 92.41, unit: "$", lift: "+20.5%" },
  { name: "Lab results widget", area: "Product page", metric: "Conversion rate", control: 3.69, variant: 4.26, unit: "%", lift: "+15.3%" },
  { name: "Subscription upgrade", area: "Side cart", metric: "Subscription revenue per visitor", control: 0.26, variant: 0.37, unit: "$", lift: "+40.5%" },
];

export const toolkit = [
  "A/B Testing",
  "CRO",
  "Intelligems",
  "GA4",
  "Server-side tracking",
  "heatmap.com",
  "Cohort analysis",
  "Liquid",
];
