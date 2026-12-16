// Local service directory. Only a slug is returned. Never store or transmit the description.
const matches = [
  ['company-knowledge', /\b(knowledge|brain|wiki|company memory|polic(?:y|ies)|handbook|manuals?|onboarding|notes?|documents?|sops?|procedures?|files?|institutional|permissions?|company search|internal search|training materials|find answers|shared memory)\b/],
  ['growth-analysis', /\b(search rankings?|seo|aeo|ads?|ad spend|campaigns?|marketing|attribution|conversions?|acquisition|traffic|growth|visibility|paid search|leads? sources?|more (?:leads|customers|sales)|generate leads|search results|ai search)\b/],
  ['managed-automation', /\b(broke|broken|stops? working|monitor\w*|outages?|maintenance|maintain\w*|reliable|reliability|fail\w*|downtime|rollout|deploy\w*|keep running|keeps breaking|launch|ongoing support)\b/],
  ['report-reconciliation', /\b(report\w*|dashboards?|forecast\w*|reconcil\w*|financ\w*|margin\w*|profit\w*|numbers?|discrepanc\w*|totals?|analytics|metrics?|commissions?)\b/],
  ['custom-software', /\b(portals?|custom (?:tool|software|system|platform|app)|applications?|approvals?|internal tools?|bespoke|build (?:a|an) (?:tool|app)|replace \w+ spreadsheets?|workspace)\b/],
  ['systems-integration', /\b(connect\w*|integrat\w*|sync\w*|legacy|double entry|cop(?:y|ied)\w*|twice|data entry|duplicate\w*|rekey\w*|apis?|transferring|between (?:systems|apps|tools)|talk to each other)\b/],
  ['ai-agents', /\b(follow ?ups?|repl\w*|emails?|inbox|requests?|messages?|leads?|responses?|chatbots?|draft\w*|triage|agents?|teammates?|remind\w*|tickets?|support|automation|automate|scheduling|appointments?|routine|repetitive)\b/]
];
export function findService(line) {
  const text = line.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  if (!text) return null;
  return matches.find(([,pattern])=>pattern.test(text))?.[0] ?? null;
}
