export type SeoRoute = {
  /** Route path without a leading or trailing slash. Empty string is the home page. */
  path: string;
  title: string;
  description: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: string;
  /** JSON-LD structured data injected into this route's <head>. */
  schema: Record<string, unknown>;
};

export const SITE_URL = "https://forgebuilds.github.io/ForgeHQ";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const STRUCT_ID = `${SITE_URL}/#struct`;

const organization = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Forge",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/forgelogo.png`,
  sameAs: ["https://github.com/ForgeBuilds"],
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "Forge",
  description:
    "Forge builds Struct, a free desktop workspace for working with an AI coding agent.",
  publisher: { "@id": ORGANIZATION_ID },
};

const structApp = {
  "@type": "SoftwareApplication",
  "@id": STRUCT_ID,
  name: "Struct",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Windows, macOS, Linux",
  url: `${SITE_URL}/products/struct/`,
  description:
    "A lightweight, local-first desktop workspace for working with an AI coding agent. Review proposed edits, choose your model, and connect MCP tools.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@id": ORGANIZATION_ID },
};

function graph(...nodes: Record<string, unknown>[]): Record<string, unknown> {
  return { "@context": "https://schema.org", "@graph": nodes };
}

function breadcrumb(items: Array<{ name: string; path: string }>): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path ? `${SITE_URL}/${item.path}/` : `${SITE_URL}/`,
    })),
  };
}

export const seoRoutes: SeoRoute[] = [
  {
    path: "",
    title: "Forge — Struct, a local-first AI coding agent",
    description:
      "Forge builds Struct, a free desktop workspace for working with an AI coding agent. Open a project, choose your model, and review every change.",
    changefreq: "weekly",
    priority: "1.0",
    schema: graph(organization, website, structApp),
  },
  {
    path: "products/struct",
    title: "Struct — AI coding agent desktop workspace | Forge",
    description:
      "Struct is a lightweight, local-first desktop workspace for an AI coding agent. Review proposed edits, choose your model, and connect MCP tools.",
    changefreq: "weekly",
    priority: "0.9",
    schema: graph(
      organization,
      structApp,
      breadcrumb([
        { name: "Home", path: "" },
        { name: "Struct", path: "products/struct" },
      ]),
    ),
  },
  {
    path: "downloads",
    title: "Download Struct for Windows, macOS, and Linux | Forge",
    description:
      "Download Struct for Windows, macOS, and Linux. Free to use, local-first, with no subscription and no paywall.",
    changefreq: "weekly",
    priority: "0.8",
    schema: graph(
      organization,
      structApp,
      breadcrumb([
        { name: "Home", path: "" },
        { name: "Downloads", path: "downloads" },
      ]),
    ),
  },
  {
    path: "documentation",
    title: "Struct documentation — setup, models, and MCP | Forge",
    description:
      "Set up Struct, connect hosted providers or local Ollama models, and configure MCP tools. Guides, setup steps, and answers to common questions.",
    changefreq: "weekly",
    priority: "0.7",
    schema: graph(
      organization,
      {
        "@type": "TechArticle",
        headline: "Struct documentation",
        url: `${SITE_URL}/documentation/`,
        description:
          "Set up Struct, connect hosted providers or local Ollama models, and configure MCP tools.",
        publisher: { "@id": ORGANIZATION_ID },
      },
      breadcrumb([
        { name: "Home", path: "" },
        { name: "Documentation", path: "documentation" },
      ]),
    ),
  },
  {
    path: "contact",
    title: "Contact Forge",
    description:
      "Get in touch with the Forge team about Struct, bug reports, or partnership questions.",
    changefreq: "yearly",
    priority: "0.5",
    schema: graph(
      organization,
      {
        "@type": "ContactPage",
        name: "Contact Forge",
        url: `${SITE_URL}/contact/`,
        description:
          "Get in touch with the Forge team about Struct, bug reports, or partnership questions.",
      },
      breadcrumb([
        { name: "Home", path: "" },
        { name: "Contact", path: "contact" },
      ]),
    ),
  },
  {
    path: "privacypolicyandterms",
    title: "Privacy Policy and Terms of Use | Forge",
    description:
      "Read the Forge privacy policy and terms of use for the website and the Struct desktop app.",
    changefreq: "yearly",
    priority: "0.3",
    schema: graph(
      organization,
      {
        "@type": "WebPage",
        name: "Privacy Policy and Terms of Use",
        url: `${SITE_URL}/privacypolicyandterms/`,
        description:
          "Read the Forge privacy policy and terms of use for the website and the Struct desktop app.",
      },
      breadcrumb([
        { name: "Home", path: "" },
        { name: "Privacy Policy and Terms", path: "privacypolicyandterms" },
      ]),
    ),
  },
];

export function urlFor(route: SeoRoute): string {
  return route.path ? `${SITE_URL}/${route.path}/` : `${SITE_URL}/`;
}
