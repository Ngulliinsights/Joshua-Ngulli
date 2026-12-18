import { caseStudies, lastUpdated, profile, SITE_URL } from "@/data/portfolio";
import type { CaseStudy } from "@/data/portfolio";

type Node = Record<string, unknown>;

const context = "https://schema.org";

export const siteName = `${profile.shortName} · ${profile.brand}`;
export const personId = `${SITE_URL}/#person`;
export const websiteId = `${SITE_URL}/#website`;
export const workUrl = (slug: string) => `${SITE_URL}/work/${slug}`;
export const workId = (slug: string) => `${workUrl(slug)}#work`;

export function siteGraph(): Node {
  return {
    "@context": context,
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: profile.alternateNames,
        jobTitle: profile.role,
        email: profile.email,
        url: SITE_URL,
        address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "University of Nairobi" },
        sameAs: [profile.linkedin, profile.github],
        brand: { "@type": "Brand", name: profile.brand, logo: `${SITE_URL}${profile.logoPath}` },
      },
      { "@type": "WebSite", "@id": websiteId, url: SITE_URL, name: siteName, publisher: { "@id": personId } },
      ...caseStudies.map((study) => ({
        "@type": "CreativeWork",
        "@id": workId(study.slug),
        name: study.name,
        description: study.summary,
        url: workUrl(study.slug),
        keywords: study.tags.join(", "),
        inLanguage: "en",
        dateModified: lastUpdated,
        creator: { "@id": personId },
      })),
    ],
  };
}

export function homePageGraph(): Node {
  return {
    "@context": context,
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: profile.seoTitle,
        description: profile.description,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        dateModified: lastUpdated,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: caseStudies.map((study, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: study.name,
            url: workUrl(study.slug),
          })),
        },
      },
    ],
  };
}

export function casePageGraph(study: CaseStudy): Node {
  const url = workUrl(study.slug);
  return {
    "@context": context,
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${study.name} case study`,
        description: study.summary,
        isPartOf: { "@id": websiteId },
        about: { "@id": workId(study.slug) },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        dateModified: lastUpdated,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/#work` },
          { "@type": "ListItem", position: 3, name: study.name, item: url },
        ],
      },
    ],
  };
}
