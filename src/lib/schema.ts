import { absoluteUrl, siteConfig } from "@/lib/site";

export type JsonLdGraph = {
  "@context": "https://schema.org";
  "@graph": Record<string, unknown>[];
};

export const orgId = () => `${siteConfig.url}/#organization`;
export const websiteId = () => `${siteConfig.url}/#website`;

export type BusinessDetails = {
  name: string;
  legalName: string;
  description: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  orderUrl: string;
  sameAs: string[];
};

function organizationNode(business?: BusinessDetails): Record<string, unknown> {
  const name = business?.name ?? siteConfig.name;
  const legalName = business?.legalName ?? siteConfig.legalName;
  const email = business?.email ?? siteConfig.email;
  const phone = business?.phone ?? siteConfig.phone;
  const address = business?.address ?? siteConfig.address;
  const orderUrl = business?.orderUrl ?? siteConfig.orderUrl;
  const sameAs = business?.sameAs ?? siteConfig.sameAs;
  const logoUrl = absoluteUrl(siteConfig.logoPath);

  return {
    "@type": ["Organization", "CafeOrCoffeeShop"],
    "@id": orgId(),
    name,
    legalName,
    url: siteConfig.url,
    email,
    telephone: phone,
    servesCuisine: "Coffee",
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    hasMenu: orderUrl,
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(siteConfig.foundingYear
      ? { foundingDate: String(siteConfig.foundingYear) }
      : {}),
  };
}

function websiteNode(business?: BusinessDetails): Record<string, unknown> {
  const node: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": websiteId(),
    url: siteConfig.url,
    name: business?.name ?? siteConfig.name,
    description: business?.description ?? siteConfig.description,
    publisher: { "@id": orgId() },
    inLanguage: siteConfig.locale.replace("_", "-"),
  };

  // SearchAction only when searchPath is configured on the clone.
  if (siteConfig.searchPath) {
    node.potentialAction = {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: absoluteUrl(siteConfig.searchPath),
      },
      "query-input": "required name=search_term_string",
    };
  }

  return node;
}

type PageSchemaInput = {
  /** schema.org @type for the page entity. */
  type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  path: string;
  name: string;
  description: string;
  /** Include BreadcrumbList for non-home pages. */
  breadcrumbs?: { name: string; path: string }[];
  business?: BusinessDetails;
};

/** Sitewide Organization + WebSite graph nodes (shared @ids). */
export function buildSiteGraph(business?: BusinessDetails): Record<string, unknown>[] {
  return [organizationNode(business), websiteNode(business)];
}

/** Per-page WebPage subtype + optional breadcrumbs, linked to WebSite/Organization. */
export function buildPageGraph({
  type,
  path,
  name,
  description,
  breadcrumbs,
  business,
}: PageSchemaInput): Record<string, unknown>[] {
  const pageUrl = absoluteUrl(path);
  const pageId = `${pageUrl}#webpage`;

  const pageNode: Record<string, unknown> = {
    "@type": type,
    "@id": pageId,
    url: pageUrl,
    name,
    description,
    isPartOf: { "@id": websiteId() },
    about: { "@id": orgId() },
    inLanguage: siteConfig.locale.replace("_", "-"),
  };

  const nodes: Record<string, unknown>[] = [...buildSiteGraph(business), pageNode];

  if (breadcrumbs && breadcrumbs.length > 0) {
    nodes.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.path),
      })),
    });
    pageNode.breadcrumb = { "@id": `${pageUrl}#breadcrumb` };
  }

  return nodes;
}

export function toJsonLd(graph: Record<string, unknown>[]): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
