import { caseStudies, lastUpdated, profile, SITE_URL } from "@/data/portfolio";

export const dynamic = "force-static";

export function GET(): Response {
  const lines = [
    `# ${profile.name} (${profile.brand})`,
    "",
    `> ${profile.description}`,
    "",
    "## Pages",
    `- [Home](${SITE_URL}/): ${profile.role}. What I can do, where each system stands, stack and contact.`,
    ...caseStudies.map((study) => `- [${study.name}](${SITE_URL}/work/${study.slug}): ${study.tagline} ${study.summary}`),
    "",
    "## Contact",
    `- Email: ${profile.email}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    "",
    `Last updated: ${lastUpdated}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
