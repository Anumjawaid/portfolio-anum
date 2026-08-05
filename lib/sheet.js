import Papa from "papaparse";

function splitList(value, sep) {
  if (!value) return [];
  return value
    .split(sep)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Fetches and parses the Google Sheet published as CSV.
 * Expected columns (case-sensitive header row in the sheet):
 *
 *   id          - unique slug, e.g. "oikla-saas". Used in the URL /case-studies/[id]
 *   industry    - e.g. "SaaS & Subscription". Rows with the same industry are grouped together.
 *   client      - client/company name
 *   title       - the case study headline
 *   platform    - e.g. "Wix Velo" or "MERN"
 *   challenge   - short label, e.g. "Split payments"
 *   backend     - short label, e.g. "Node + Firebase"
 *   problem     - one paragraph describing the problem
 *   build       - bullet points, separated by a pipe character |
 *   flow        - flow diagram steps, separated by a pipe character |
 *   stack       - technologies used, separated by commas
 *   tags        - one or more of: payment-gateway, rbac, firebase, api-integration, mern
 *                 (comma separated) -- used to route the hero's capability chips
 *   images      - public image URLs (e.g. Google Drive share links), separated by a pipe |
 *                 Optionally add a caption per image with a double-colon: URL::Caption
 *                 e.g. "https://...img1.jpg::Homepage|https://...img2.jpg::Project detail page"
 *                 Leave blank to show a "screenshot coming soon" placeholder.
 *   order       - a number controlling display order (optional, lower = earlier)
 */
// export async function getCaseStudies() {
//   const url = process.env.SHEET_CSV_URL;
//   if (!url || url.includes("REPLACE_ME")) {
//     throw new Error(
//       "SHEET_CSV_URL is not set. Add it to .env.local (dev) or your Vercel project's Environment Variables (production). See .env.local.example."
//     );
//   }

//   const res = await fetch(url);
//   if (!res.ok) {
//     throw new Error(`Failed to fetch the Google Sheet CSV (status ${res.status}). Check the sheet is shared as "Anyone with the link".`);
//   }
//   const csvText = await res.text();
//   const { data } = Papa.parse(csvText, { header: true, skipEmptyLines: true });
//   console.log(`Fetched ${data.length} rows from the Google Sheet CSV.`);
//   console.log("First row:", data[0]);

//   return data
//     .filter((row) => row.id && row.title)
//     .map((row) => ({
//       id: row.id.trim(),
//       industry: row.industry?.trim() || "General",
//       client: row.client?.trim() || "",
//       title: row.title?.trim() || "",
//       platform: row.platform?.trim() || "",
//       challenge: row.challenge?.trim() || "",
//       backendLabel: row.backend?.trim() || "",
//       problem: row.problem?.trim() || "",
//       build: splitList(row.build, "|"),
//       flow: splitList(row.flow, "|"),
//       stack: splitList(row.stack, ","),
//       tags: splitList(row.tags, ",").map((t) => t.toLowerCase()),
//       images: splitList(row.images, "|").map((entry) => {
//         const [url, caption] = entry.split("::").map((s) => s.trim());
//         return caption ? { url, caption } : { url };
//       }),
//       order: Number(row.order) || 999,
//     }))
//     .sort((a, b) => a.order - b.order);
// }

// /** Groups a flat case-study list into industries, preserving first-seen order. */
// export function groupByIndustry(caseStudies) {
//   const map = new Map();
//   for (const cs of caseStudies) {
//     if (!map.has(cs.industry)) map.set(cs.industry, []);
//     map.get(cs.industry).push(cs);
//   }
//   return Array.from(map.entries()).map(([label, cases]) => ({
//     id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
//     label,
//     cases,
//   }));
// }

// /** Finds the industry+case-index of the first case study matching a capability tag. */
// export function findFirstByTag(industries, tagId) {
//   for (const industry of industries) {
//     const idx = industry.cases.findIndex((c) => c.tags.includes(tagId));
//     if (idx !== -1) return { industryId: industry.id, caseIndex: idx };
//   }
//   return null;
// }

export async function getCaseStudies() {
  const url = process.env.SHEET_CSV_URL;
  console.log("SHEET_CSV_URL:", url); // is it even set?

  const res = await fetch(url);
  const csvText = await res.text();
  console.log("Raw CSV first 500 chars:", csvText.slice(0, 500)); // did the sheet actually return data?

  const { data } = Papa.parse(csvText, { header: true, skipEmptyLines: true });
  console.log("Parsed rows:", data.length, data[0]); // did parsing work?

  return data
    .filter((row) => row.id && row.title)
    .map((row) => ({ 
      id: row.id.trim(),
      industry: row.industry?.trim() || "General",
      client: row.client?.trim() || "",
      title: row.title?.trim() || "",
      platform: row.platform?.trim() || "",
      challenge: row.challenge?.trim() || "",
      backendLabel: row.backend?.trim() || "",
      problem: row.problem?.trim() || "",
      build: splitList(row.build, "|"),
      flow: splitList(row.flow, "|"),
      stack: splitList(row.stack, ","),
      tags: splitList(row.tags, ",").map((t) => t.toLowerCase()),
      images: splitList(row.images, "|").map((entry) => {
        const [url, caption] = entry.split("::").map((s) => s.trim());
        return caption ? { url, caption } : { url };
      }),
      order: Number(row.order) || 999,
    }));
}
/** Groups a flat case-study list into industries, preserving first-seen order. */
export function groupByIndustry(caseStudies) {
  const map = new Map();
  for (const cs of caseStudies) {
    if (!map.has(cs.industry)) map.set(cs.industry, []);
    map.get(cs.industry).push(cs);
  }
  return Array.from(map.entries()).map(([label, cases]) => ({
    id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    label,
    cases,
  }));
}

/** Finds the industry+case-index of the first case study matching a capability tag. */
export function findFirstByTag(industries, tagId) {
  for (const industry of industries) {
    const idx = industry.cases.findIndex((c) => c.tags.includes(tagId));
    if (idx !== -1) return { industryId: industry.id, caseIndex: idx };
  }
  return null;
}