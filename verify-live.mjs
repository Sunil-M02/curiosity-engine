const base = "https://www.curiosityfields.com/article/";

const sources = [
  "skin-inspired-waterproof-flame-retardant-coating",
  "hydrogen-palladium-membranes-destroy-pfas-forever-chemicals",
  "dual-atom-catalysts-dual-sabatier-hydrogen-fuel-cells",
  "lunar-regolith-vermicompost-moon-potatoes",
  "vitamin-b12-catalyst-zinc-air-battery",
  "active-nonreciprocal-materials-crawl-dig"
];

const pages = [
  "long-duration-energy-storage-grid-resilience-blackouts",
  ...sources,
  "why-paper-cuts-hurt-more-than-larger-wounds-nerve-density",
  "why-satellites-dont-fall-earth",
  "alphafold-protein-folding-explained",
  "carbon-capture-industrial-manufacturing-decarbonization"
];

const oldSlug = "long-duration-energy-storage-grid-resilience-illinois";
const newSlug = "long-duration-energy-storage-grid-resilience-blackouts";

for (const slug of pages) {
  try {
    const response = await fetch(base + slug);
    const html = await response.text();

    const canonicalTag = html.match(
      /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i
    )?.[0] || "";

    const canonical = canonicalTag.match(
      /\bhref=["']([^"']+)["']/i
    )?.[1] || "MISSING";

    const robotsTag = html.match(
      /<meta\b(?=[^>]*\bname=["'](?:robots|googlebot)["'])[^>]*>/i
    )?.[0] || "";

    const robots = robotsTag.match(
      /\bcontent=["']([^"']+)["']/i
    )?.[1] || response.headers.get("x-robots-tag") || "Not set";

    const links = [
      ...html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi)
    ].map(match => match[1]);

    const newLinks = links.filter(link => link.includes(newSlug)).length;
    const oldLinks = links.filter(link => link.includes(oldSlug)).length;

    console.log("\nPAGE:", slug);
    console.log("HTTP:", response.status);
    console.log("Canonical:", canonical);
    console.log("Robots:", robots);

    if (sources.includes(slug)) {
      console.log("Correct destination links:", newLinks);
      console.log("Old broken links:", oldLinks);
    }
  } catch (error) {
    console.log("\nERROR:", slug, error.message);
  }
}