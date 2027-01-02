#!/usr/bin/env node
/**
 * Autonomous Daily SEC EDGAR Form D Operating-Startup Radar Generator
 * Runs on GitHub Actions (zero cost, zero API keys, pure Node 20+ stdlib).
 * Fetches live SEC EDGAR Form D XML filings, strips ~66% passive funds/SPVs & D/A amendments,
 * updates docs/radar/data.json, regenerates docs/radar/index.html, and refreshes docs/sitemap.xml.
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const RADAR_DIR = path.join(ROOT, 'docs', 'radar');
const DATA_PATH = path.join(RADAR_DIR, 'data.json');
const HTML_PATH = path.join(RADAR_DIR, 'index.html');
const SITEMAP_PATH = path.join(ROOT, 'docs', 'sitemap.xml');

const USER_AGENT = 'B2BLeadMCPToolkit/1.1 (DailySECFormDRadar; contact: jurena2505@gmail.com)';

const FUND_REGEX =
  /\b(fund|lp|l\.p\.|llp|ventures|capital partners|holdings|spv|series of|trust|feeder|offshore|realty|reit|opportunity zone|syndicate|co-invest|investment group|private equity|hedge fund|credit fund|asset management|pooled investment)\b/i;

function decodeXml(str = '') {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function tag(xml, name) {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)<\\/${name}>`, 'i'));
  return m ? decodeXml(m[1]) : '';
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtUsd(n) {
  const num = Number(n) || 0;
  if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(2)}M`;
  if (num >= 1_000) return `$${Math.round(num / 1_000).toLocaleString('en-US')}K`;
  return `$${num.toLocaleString('en-US')}`;
}

async function fetchText(url, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/xml, text/xml, application/atom+xml, */*' },
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchFreshFormD(maxFilings = 35) {
  const atomUrl =
    'https://www.sec.gov/cgi-bin/browse-edgar?action=getcurrent&type=D&company=&dateb=&owner=include&start=0&count=40&output=atom';
  const atom = await fetchText(atomUrl, 15000);
  if (!atom) return [];

  const entries = [...atom.matchAll(/<entry>([\s\S]*?)<\/entry>/gi)].map((m) => m[1]);
  const results = [];

  for (const entry of entries) {
    if (results.length >= maxFilings) break;
    const title = tag(entry, 'title');
    if (/\bD\/A\b/i.test(title)) continue; // skip amendments

    const linkMatch = entry.match(/<link[^>]+href="([^"]+)"/i);
    if (!linkMatch) continue;
    const indexUrl = linkMatch[1];
    const updated = tag(entry, 'updated').slice(0, 10);

    // Resolve primary_doc.xml from filing index folder
    const folderUrl = indexUrl.replace(/[^/]+$/, '');
    const xmlUrl = `${folderUrl}primary_doc.xml`;
    const xml = await fetchText(xmlUrl, 10000);
    if (!xml || !xml.includes('<edgarSubmission')) continue;

    const companyName = tag(xml, 'entityName');
    const industryGroup = tag(xml, 'industryGroupType');
    if (!companyName || FUND_REGEX.test(`${companyName} ${industryGroup}`)) continue;

    const amountSoldUsd = Number(tag(xml, 'totalAmountSold')) || 0;
    const totalOfferingUsd = Number(tag(xml, 'totalOfferingAmount')) || 0;
    if (amountSoldUsd < 100_000) continue;

    const investorCount = Number(tag(xml, 'totalNumberAlreadyInvested')) || 0;
    const city = tag(xml, 'city');
    const state = tag(xml, 'stateOrCountry');
    const first = tag(xml, 'firstName');
    const last = tag(xml, 'lastName');
    const primaryFounder = [first, last].filter(Boolean).join(' ').trim() || 'Executive Officer';

    results.push({
      companyName,
      filingDate: updated || new Date().toISOString().slice(0, 10),
      industryGroup: industryGroup || 'Technology / Operating',
      amountSoldUsd,
      totalOfferingUsd,
      investorCount,
      city,
      state,
      primaryFounder,
      secFilingUrl: xmlUrl,
    });

    // Polite SEC rate limit (~5 req/sec max)
    await new Promise((r) => setTimeout(r, 220));
  }
  return results;
}

function renderHtml(records, updatedIso) {
  const totalRaised = records.reduce((acc, r) => acc + (Number(r.amountSoldUsd) || 0), 0);
  const topStates = [...new Set(records.map((r) => r.state).filter(Boolean))].slice(0, 8);
  const rowsHtml = records
    .map(
      (r) => `
      <tr data-search="${escapeHtml(`${r.companyName} ${r.industryGroup} ${r.city} ${r.state} ${r.primaryFounder}`.toLowerCase())}" data-state="${escapeHtml(r.state || '')}">
        <td><strong>${escapeHtml(r.companyName)}</strong><br><small style="color:#94a3b8">${escapeHtml(r.industryGroup || 'Operating Startup')}</small></td>
        <td>${escapeHtml(r.filingDate)}</td>
        <td style="color:#6ee7b7;font-family:'JetBrains Mono',monospace;font-weight:700">${fmtUsd(r.amountSoldUsd)}</td>
        <td>${Number(r.investorCount) || '—'}</td>
        <td>${escapeHtml([r.city, r.state].filter(Boolean).join(', ') || 'US')}</td>
        <td>${escapeHtml(r.primaryFounder || '—')}</td>
        <td><a href="${escapeHtml(r.secFilingUrl)}" target="_blank" rel="noopener">SEC XML &nearr;</a></td>
      </tr>`
    )
    .join('\n');

  const stateOptions = topStates
    .map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Daily SEC Form D Funded US Startups Radar (Non-Fund Operating Companies)</title>
  <meta name="description" content="Auto-updated daily feed of newly funded US operating startups directly from SEC EDGAR Form D XML filings (passive VC funds & SPVs stripped). Export verified founder emails with Watch Mode." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet" />
  <style>
    :root { --bg:#070d19; --surface:#0e172a; --surface2:#131f38; --border:rgba(148,163,184,.2); --text:#f8fafc; --muted:#94a3b8; --cyan:#38bdf8; --green:#34d399; }
    * { box-sizing:border-box; margin:0; padding:0; }
    body { font-family:'Inter',sans-serif; background:radial-gradient(900px 450px at 50% -10%, rgba(56,189,248,.14), transparent 70%), var(--bg); color:var(--text); line-height:1.6; }
    a { color:var(--cyan); text-decoration:none; }
    a:hover { text-decoration:underline; }
    .container { max-width:1120px; margin:0 auto; padding:0 20px; }
    nav { border-bottom:1px solid var(--border); background:rgba(7,13,25,.9); position:sticky; top:0; z-index:10; }
    .nav-inner { display:flex; justify-content:space-between; align-items:center; padding:14px 0; gap:12px; flex-wrap:wrap; }
    .brand { font-family:'Plus Jakarta Sans',sans-serif; font-weight:800; font-size:1.05rem; color:#fff; }
    .brand span { color:var(--cyan); }
    .btn { display:inline-flex; align-items:center; gap:6px; padding:10px 16px; border-radius:10px; font-weight:700; font-size:.9rem; border:1px solid transparent; }
    .btn-primary { background:linear-gradient(135deg,#38bdf8,#34d399); color:#04111d !important; }
    .btn-outline { background:rgba(255,255,255,.04); border-color:var(--border); color:#e2e8f0; }
    header { padding:46px 0 28px; }
    .pill { display:inline-block; padding:5px 12px; border-radius:999px; background:rgba(52,211,153,.14); border:1px solid rgba(52,211,153,.35); color:#6ee7b7; font-size:.8rem; font-weight:700; margin-bottom:14px; }
    h1 { font-family:'Plus Jakarta Sans',sans-serif; font-size:clamp(1.8rem,4vw,2.75rem); line-height:1.15; letter-spacing:-.03em; margin-bottom:12px; }
    .sub { color:var(--muted); max-width:760px; font-size:1rem; margin-bottom:22px; }
    .stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:12px; margin-bottom:24px; }
    .stat { background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px; }
    .stat strong { display:block; font-size:1.35rem; font-family:'JetBrains Mono',monospace; color:#fff; }
    .stat span { font-size:.82rem; color:var(--muted); }
    .cta-banner { background:linear-gradient(135deg, rgba(56,189,248,.14), rgba(52,211,153,.12)); border:1px solid rgba(52,211,153,.4); border-radius:14px; padding:20px 22px; display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap; margin-bottom:24px; }
    .cta-banner p { color:#e2e8f0; font-size:.94rem; max-width:650px; }
    .controls { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:16px; }
    input, select { background:var(--surface); border:1px solid var(--border); color:#fff; padding:10px 14px; border-radius:10px; font-family:inherit; font-size:.9rem; }
    input { flex:1; min-width:240px; }
    .table-wrap { overflow-x:auto; background:var(--surface); border:1px solid var(--border); border-radius:14px; margin-bottom:40px; }
    table { width:100%; border-collapse:collapse; font-size:.9rem; }
    th, td { padding:13px 15px; text-align:left; border-bottom:1px solid var(--border); }
    th { background:var(--surface2); font-size:.76rem; text-transform:uppercase; letter-spacing:.05em; color:#cbd5e1; }
    tr:last-child td { border-bottom:none; }
    footer { border-top:1px solid var(--border); padding:28px 0 42px; text-align:center; color:var(--muted); font-size:.86rem; }
  </style>
</head>
<body>
  <nav>
    <div class="container nav-inner">
      <a class="brand" href="../">&larr; B2B Lead <span>MCP Toolkit</span> · Daily SEC Radar</a>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <a class="btn btn-outline" href="https://apify.com/juki009/funded-startups-formd-enricher/examples/weekly-us-tech-ai-startups-250k-sec-form-d" target="_blank" rel="noopener">1-Click Apify Run</a>
        <a class="btn btn-primary" href="https://www.agensi.io/skills/sec-form-d-funded-startup-radar" target="_blank" rel="noopener">Get Verified Emails ($15 Deal)</a>
      </div>
    </div>
  </nav>

  <header class="container">
    <div class="pill">Auto-Updated Daily from SEC EDGAR XML · Passive VC Funds &amp; SPVs Stripped</div>
    <h1>Daily SEC Form D Funded US Startups Radar</h1>
    <p class="sub">Freshly filed US operating startups reporting equity rounds on SEC Form D — surfaced days or weeks before TechCrunch and Crunchbase. Updated automatically via GitHub Actions.</p>

    <div class="stats">
      <div class="stat"><strong>${records.length}</strong><span>Operating startups tracked</span></div>
      <div class="stat"><strong style="color:#6ee7b7">${fmtUsd(totalRaised)}</strong><span>Reported capital sold</span></div>
      <div class="stat"><strong>~66%</strong><span>Passive fund/SPV noise removed</span></div>
      <div class="stat"><strong>${escapeHtml(updatedIso.slice(0, 10))}</strong><span>Last automated sync (UTC)</span></div>
    </div>

    <div class="cta-banner">
      <div>
        <strong style="font-size:1.02rem;color:#fff">Need verified founder work emails, 0–100 scoring &amp; weekly Watch Mode?</strong>
        <p>Install the <strong>SEC Form D Funded Startup Radar</strong> Agent Skill in Claude Code / Cursor (no API keys needed, <strong>$15 launch deal</strong>) — or grab our <strong>Free B2B Lead Cleaner ($0)</strong>.</p>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <a class="btn btn-primary" href="https://www.agensi.io/skills/sec-form-d-funded-startup-radar" target="_blank" rel="noopener">Install Radar Skill ($15)</a>
        <a class="btn btn-outline" href="https://www.agensi.io/bundles/complete-b2b-lead-gen-signal-suite" target="_blank" rel="noopener">All 4 Skills Bundle ($39)</a>
      </div>
    </div>

    <div class="controls">
      <input id="q" type="search" placeholder="Filter by startup, industry, city, or founder..." />
      <select id="stateFilter"><option value="">All States</option>${stateOptions}</select>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Operating Startup</th><th>Filed</th><th>Amount Sold</th><th>Investors</th><th>Location</th><th>Primary Officer</th><th>Source</th></tr>
        </thead>
        <tbody id="tbody">${rowsHtml}</tbody>
      </table>
    </div>
  </header>

  <footer>
    <div class="container">
      Built by <strong>Jose Ureña</strong> · <a href="https://www.agensi.io/creators/juki009" target="_blank" rel="noopener">5 Live Agent Skills (Agensi.io)</a> · <a href="https://apify.com/juki009" target="_blank" rel="noopener">Apify Actors</a> · <a href="https://contra.com/jose_urena_yb3oj58r" target="_blank" rel="noopener">Custom n8n Pipelines (Contra)</a> · Public SEC EDGAR Form D metadata only.
    </div>
  </footer>

  <script>
    const q = document.getElementById('q');
    const st = document.getElementById('stateFilter');
    const rows = Array.from(document.querySelectorAll('#tbody tr'));
    function applyFilter() {
      const term = q.value.trim().toLowerCase();
      const s = st.value;
      for (const r of rows) {
        const matchQ = !term || r.dataset.search.includes(term);
        const matchS = !s || r.dataset.state === s;
        r.style.display = matchQ && matchS ? '' : 'none';
      }
    }
    q.addEventListener('input', applyFilter);
    st.addEventListener('change', applyFilter);
  </script>
</body>
</html>`;
}

async function main() {
  await fs.mkdir(RADAR_DIR, { recursive: true });
  let existing = [];
  try {
    existing = JSON.parse(await fs.readFile(DATA_PATH, 'utf-8'));
  } catch {
    existing = [];
  }

  const fresh = await fetchFreshFormD(30);
  const byKey = new Map();
  for (const r of [...fresh, ...existing]) {
    const key = (r.companyName || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (key && !byKey.has(key)) byKey.set(key, r);
  }

  const merged = [...byKey.values()]
    .sort((a, b) => String(b.filingDate).localeCompare(String(a.filingDate)) || (b.amountSoldUsd || 0) - (a.amountSoldUsd || 0))
    .slice(0, 60);

  const nowIso = new Date().toISOString();
  await fs.writeFile(DATA_PATH, JSON.stringify(merged, null, 2), 'utf-8');
  await fs.writeFile(HTML_PATH, renderHtml(merged, nowIso), 'utf-8');

  const today = nowIso.slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://jurena009.github.io/b2b-lead-mcp-toolkit/</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>https://jurena009.github.io/b2b-lead-mcp-toolkit/radar/</loc><lastmod>${today}</lastmod><changefreq>daily</changefreq><priority>0.9</priority></url>
</urlset>
`;
  await fs.writeFile(SITEMAP_PATH, sitemap, 'utf-8');
  console.log(`SEC Radar updated: ${fresh.length} fresh fetched, ${merged.length} total saved.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
