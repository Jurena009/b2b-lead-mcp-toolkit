# B2B Lead Generation & Startup Funding MCP Toolkit (Apify + n8n + Claude)

> **Interactive Showcase & Savings Calculator:** [jurena009.github.io/b2b-lead-mcp-toolkit](https://jurena009.github.io/b2b-lead-mcp-toolkit/) · **5 Live Claude Code / Cursor Agent Skills (Zero API Keys):** [agensi.io/creators/juki009](https://www.agensi.io/creators/juki009) · **4-Skill Bundle ($39, Save 43%):** [Complete B2B Lead Gen Suite](https://www.agensi.io/bundles/complete-b2b-lead-gen-signal-suite)

## Live AI Agent Skills (Claude Code, Cursor & Codex — Zero API Keys)

Prefer one-click installable Agent Skills with built-in deterministic Python 0–100 scoring, Watch Mode deduplication, and hosted email verification (no Apify account or API keys needed)?

| Agent Skill on Agensi.io | What It Does | Launch Price | Direct Link |
| :--- | :--- | :---: | :--- |
| **B2B Lead List Deduplicator & ICP Scorer** | Clean messy CSV/JSON lists, canonicalize domains, strip role/disposable emails, Watch Mode & Tier A/B/C scoring | **Free ($0)** | [Install Free](https://www.agensi.io/skills/b2b-lead-list-deduplicator-icp-scorer) |
| **SEC Form D Funded Startup Radar** | Same-day US Form D startups (strips ~66% passive funds), founder email waterfall & 0–100 scoring | **$15** *(reg. $19)* | [Open Skill](https://www.agensi.io/skills/sec-form-d-funded-startup-radar) |
| **B2B Hiring Signal & Decision-Maker Hunter** | Live hiring spikes across Workday/LinkedIn/Google/Apollo, employer clustering & hiring manager waterfall | **$15** *(reg. $19)* | [Open Skill](https://www.agensi.io/skills/b2b-hiring-signal-decision-maker-hunter) |
| **Active B2B Podcast Host Email Miner** | Active shows (<90d), direct RSS `<itunes:owner>` emails, guest/sponsor 0–100 ranking & pitch hooks | **$12** *(reg. $15)* | [Open Skill](https://www.agensi.io/skills/active-b2b-podcast-host-email-miner) |
| **Shopify Klaviyo & App Stack Qualifier** | Live 55+ app detection, avg SKU price, stockout % & retention/CRO gap scoring 0–100 | **$12** *(reg. $15)* | [Open Skill](https://www.agensi.io/skills/shopify-klaviyo-app-stack-qualifier) |
| **Complete B2B Lead Gen & Signal Suite (All 4 Paid)** | All 4 paid intelligence skills in one bundle (Save $29 / 43% off $68) | **$39 Bundle** | [Get Bundle](https://www.agensi.io/bundles/complete-b2b-lead-gen-signal-suite) |

---

Ready-to-use **MCP configurations**, **5-node n8n workflow templates**, and **verified sample outputs** for automating high-intent B2B lead generation without paying **$150–$400/month** in fixed SaaS subscriptions or **$50–$80/1k** scraper markups.

Powered by 5 fast, zero-browser, **Pay-Per-Event** Apify Actors (`~$0.12–$0.24` per 20–25 leads) — **no monthly fees, no API keys for SEC/RSS, and transparent output verification**.

---

## Why Teams Switch from Fixed SaaS to This Toolkit

| Capability | Typical B2B SaaS / Legacy Scrapers | This MCP + n8n Toolkit |
| :--- | :--- | :--- |
| **Pricing** | $99–$599/mo or $50–$80 per 1,000 leads | **$4.50–$12.00 per 1,000 leads** (~$0.12–$0.24/run) |
| **Startup Funding Speed** | Days/weeks after TechCrunch press | **Same-day SEC EDGAR Form D XML** + TechCrunch + YC |
| **Podcast Emails** | Guessed/pattern emails with high bounce | **Direct `itunes:owner` RSS email** + active 90d filter |
| **Company Tech & Hiring** | Slow headless browser or stale exports | **Zero-browser DNS (SPF/DMARC/CRM) + live ATS jobs** |
| **AI & Automation Native** | Manual CSV exports | **One-URL MCP (`mcp.apify.com`) + n8n JSON templates** |

---

## Included Actors (All MCP-Ready)

| Actor | What You Get | Speed | Pay-Per-Event Pricing | Try Free ($5 Credit) |
| :--- | :--- | :---: | :--- | :--- |
| **SEC Form D & Startup Funding Tracker** | Unified SEC EDGAR Form D (auto-excludes passive funds & amendments), TechCrunch & YC + founder, raise USD, website, email, LinkedIn & tech stack | ~25s | **$12.00 / 1,000** (~$0.24 for 20) | [Open on Apify Store](https://apify.com/juki009/funded-startups-formd-enricher) |
| **Podcast Host Email Scraper** | Verified `itunes:owner` RSS + website emails, 90-day active cadence, guest booking signals & last-8-episode sponsors | ~4s | **$4.90 / 1,000** (~$0.12 for 25) | [Open on Apify Store](https://apify.com/juki009/podcast-host-email-sponsor-miner) |
| **B2B Company Enrichment** | Zero-browser Greenhouse/Ashby/Lever hiring, DNS CRM (HubSpot/Salesforce/Marketo), DMARC security & `llms.txt` AI readiness | ~3s | **$4.50 / 1,000** companies | [Open on Apify Store](https://apify.com/juki009/b2b-company-intel-enricher) |
| **Shopify Store Scraper** | Detects 55+ installed Shopify apps (Klaviyo, Triple Whale, Attentive, Recharge), ad pixels, catalog pricing & stockout rate | ~2s | **$4.50 / 1,000** stores | [Open on Apify Store](https://apify.com/juki009/shopify-store-intel-qualifier) |
| **Atlassian & WordPress Review Scraper** | Mines 1–3 star B2B SaaS reviews for churn, switching intent, severity score & pitch hooks | ~9s | **$5.00 / 1,000** reviews | [Open on Apify Store](https://apify.com/juki009/b2b-app-painpoint-miner) |

---

## Verified Real Sample Output (Dec 30, 2026 SEC Form D Run)

Below is actual unedited output captured from [`examples/sample-sec-form-d-dec30.csv`](examples/sample-sec-form-d-dec30.csv) (direct SEC EDGAR XML filings, non-fund operating startups):

| Company | Filing Date | Amount Sold | Founder / Officer | Website | SEC Filing |
| :--- | :--- | ---: | :--- | :--- | :--- |
| **ShiftIQ Corp** | 2026-12-30 | $4,724,990 | Brian Costello (Executive Officer, Director) | `global.shiftiq.com` | [Form D XML](https://www.sec.gov/Archives/edgar/data/2163223/000216322326000001/xslFormDX01/primary_doc.xml) |
| **NitinX, Inc.** | 2026-12-30 | $3,085,000 | Priyanka Soni (Executive Officer, Director) | `nitinx.com` | [Form D XML](https://www.sec.gov/Archives/edgar/data/2172612/000217261226000001/xslFormDX01/primary_doc.xml) |
| **Journey Foods Inc.** | 2026-12-30 | $2,324,444 | Riana Lynn (Executive Officer, Director, Promoter) | `journeyfoods.com` | [Form D XML](https://www.sec.gov/Archives/edgar/data/2170083/000217008326000001/xslFormDX01/primary_doc.xml) |
| **Milo Labs, Inc.** | 2026-12-30 | $1,657,500 | George McCain (Executive Officer, Director) | `milo.ai` | [Form D XML](https://www.sec.gov/Archives/edgar/data/2162394/000216239426000001/xslFormDX01/primary_doc.xml) |
| **Sidocel, Inc.** | 2026-12-30 | $1,000,000 | Frank Li (Executive Officer, Director) | `sidocel.com` | [Form D XML](https://www.sec.gov/Archives/edgar/data/2172546/000217254626000001/xslFormDX01/primary_doc.xml) |

---

## Ready-to-Import n8n Workflows

1. **[`n8n/sec-form-d-weekly-leads.json`](n8n/sec-form-d-weekly-leads.json)** — Weekly Monday 9AM automated **SEC Form D + TechCrunch + YC** newly funded startup pipeline with **Watch Mode** (`onlyNewSinceLastRun: true`) + CSV export (`~$0.24` per 20 leads).
2. **[`n8n/podcast-outreach-miner.json`](n8n/podcast-outreach-miner.json)** — 4-second **Active B2B Podcast Host Email & Guest/Sponsor Outreach** pipeline + CSV export (`~$0.12` per 25 leads), pre-filtered for `acceptsGuests == true`.
3. **[`n8n/shopify-klaviyo-qualifier.json`](n8n/shopify-klaviyo-qualifier.json)** — 2-second **Shopify Store App-Stack & Klaviyo Lead Qualifier** pipeline + CSV export (`~$0.05` per 10 stores) for ecommerce & retention agencies.
4. **[`n8n/b2b-company-dns-hiring-enricher.json`](n8n/b2b-company-dns-hiring-enricher.json)** — 3-second **B2B Company Enrichment (ATS Hiring, DNS CRM, DMARC & `llms.txt`)** pipeline + CSV export (`~$0.05` per 10 companies) for Clay/outbound workflows.
5. **[`n8n/saas-review-painpoint-miner.json`](n8n/saas-review-painpoint-miner.json)** — 8-second **Atlassian & WordPress B2B SaaS Pain-Point & Churn Miner** pipeline + CSV export (`~$0.10` per 20 analyzed reviews).

### 3-Step Setup in n8n
1. Open **n8n** → **Workflows** → **Import from File** and pick any JSON file in `n8n/`.
2. Get an Apify API token (Apify includes **$5/month in free usage** — enough for hundreds of runs).
3. Replace `YOUR_APIFY_TOKEN` in the HTTP Request `Authorization: Bearer ...` header and click **Test workflow**.

---

## Verified Sample CSV Datasets

- **[`examples/sample-sec-form-d-dec30.csv`](examples/sample-sec-form-d-dec30.csv)** — 12 verified SEC EDGAR Form D operating startups (Dec 30, 2026) with raise amounts, founders, websites & SEC XML links.
- **[`examples/sample-b2b-podcasts-dec31.csv`](examples/sample-b2b-podcasts-dec31.csv)** — 11 active B2B SaaS & founder podcasts (Dec 31, 2026) with direct RSS host emails, publishing cadence & sponsor signals.

---

## Quick Start: Connect to Claude Desktop / Cursor via MCP

Copy [`mcp/claude-desktop-config.json`](mcp/claude-desktop-config.json) into your MCP client configuration and replace `YOUR_APIFY_TOKEN`:

```json
{
  "mcpServers": {
    "apify-b2b-leads": {
      "url": "https://mcp.apify.com/?actors=juki009/funded-startups-formd-enricher,juki009/podcast-host-email-sponsor-miner,juki009/b2b-company-intel-enricher,juki009/shopify-store-intel-qualifier,juki009/b2b-app-painpoint-miner",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

Example prompts you can immediately run in Claude / Cursor:
- *"Find 20 US startups that raised over $500K via SEC Form D this week (exclude funds) and show their websites and pitch hooks."*
- *"Find 25 active B2B SaaS podcasts with verified host emails that published in the last 90 days and accept guests."*
- *"Enrich stripe.com, linear.app, and vercel.com for hiring roles, CRM/ad pixels, DMARC security, and llms.txt readiness."*

---

## Data Compliance & Transparency

All 5 Actors process **publicly available business, regulatory (SEC EDGAR), RSS, and DNS/HTTP metadata** only. No login bypassing, no private personal data scraping, and predictable pay-per-event billing.

## License

Templates and sample configs in this repository are MIT licensed. Individual Actor runs execute on Apify under transparent pay-per-event pricing.
