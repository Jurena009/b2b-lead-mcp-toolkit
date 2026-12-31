# B2B Lead Generation & Market Intelligence MCP Toolkit (Apify + n8n + Claude)

Ready-to-use **MCP configurations**, **n8n workflow templates**, and **real sample outputs** for automating high-intent B2B lead generation without paying $150–$400/month in fixed SaaS subscriptions.

Powered by 5 fast, zero-browser, **Pay-Per-Event** Apify Actors (starting at **$4.50 / 1,000 leads** — ~$0.11–$0.24 per 20–25 leads).

---

## Included Actors (All MCP-Ready)

| Actor | Best For | Speed | Pay-Per-Event Pricing | Link |
| :--- | :--- | :---: | :--- | :--- |
| **Startup Funding Tracker: SEC Form D, TechCrunch & YC** | Multi-source startup funding monitor combining SEC Form D filings, TechCrunch & Y Combinator launches | ~40s | $12 / 1,000 leads (~$0.24 for 20) | [Open on Apify Store](https://apify.com/juki009/funded-startups-formd-enricher) |
| **Podcast Host Email Scraper: Guest & Sponsor Outreach** | Verified public RSS + website fallback host emails, cadence, guest booking & 8-episode sponsor detection | ~4s | $4.90 / 1,000 leads (~$0.12 for 25) | [Open on Apify Store](https://apify.com/juki009/podcast-host-email-sponsor-miner) |
| **B2B Company Enrichment: Tech Stack, Hiring & DNS CRM** | Zero-browser Greenhouse/Ashby hiring, DNS CRM (HubSpot/Salesforce/Marketo), DMARC & `llms.txt` | ~3s | $4.50 / 1,000 companies | [Open on Apify Store](https://apify.com/juki009/b2b-company-intel-enricher) |
| **Shopify Store Scraper: Apps, Pricing & Lead Qualifier** | Installed Shopify apps (Klaviyo, Triple Whale, Attentive, Recharge), catalog pricing & store tier | ~2s | $4.50 / 1,000 stores | [Open on Apify Store](https://apify.com/juki009/shopify-store-intel-qualifier) |
| **Atlassian & WordPress Review Scraper: B2B Pain Points** | Mining 1–3 star B2B SaaS reviews for churn, switching intent & product gaps | ~9s | $5 / 1,000 reviews | [Open on Apify Store](https://apify.com/juki009/b2b-app-painpoint-miner) |

---

## Real Sample Data (Verified Dec 30, 2026 SEC Form D Run)

A single 42-second run scanned 125 fresh SEC EDGAR filings (excluding passive investment funds and `Form D/A` amendments) and surfaced **$36M+ in newly raised capital from a single day**. See [`examples/sample-sec-form-d-dec30.csv`](examples/sample-sec-form-d-dec30.csv) for the clean CSV sample.

| Company | Location | Industry | Raised (USD) | Founder / Officer | Website |
| :--- | :--- | :--- | ---: | :--- | :--- |
| **ShiftIQ Corp** | Santa Monica, CA | Technology | $4,724,990 | Brian Costello | global.shiftiq.com |
| **NitinX, Inc.** | Santa Clara, CA | Technology | $3,085,000 | Priyanka Soni | nitinx.com |
| **Journey Foods Inc.** | Austin, TX | Technology | $2,324,444 | Riana Lynn | journeyfoods.com |
| **Milo Labs, Inc.** | New York, NY | Technology | $1,657,500 | George McCain | milo.ai |
| **Sidocel, Inc.** | Philadelphia, PA | Biotechnology | $1,000,000 | Frank Li | sidocel.com |
| **ShotPay Inc.** | New Braunfels, TX | Fintech | $670,000 | Cameron Toor | shotpay.com |
| **Didati Inc.** | Durango, CO | Technology | $525,000 | Bryan Santangelo | didati.com |

---

## Quick Start 1: Connect to Claude Desktop / Cursor via MCP

Copy [`mcp/claude-desktop-config.json`](mcp/claude-desktop-config.json) into your MCP client configuration and replace `YOUR_APIFY_TOKEN` with your Apify API token:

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

---

## Quick Start 2: Import the 1-Click n8n Workflows

Choose either ready-to-import workflow template:

- **Startup Funding Tracker (Weekly Schedule):** [`n8n/sec-form-d-weekly-leads.json`](n8n/sec-form-d-weekly-leads.json) — streams newly funded startups into Google Sheets, Airtable, HubSpot, or Clay.
- **Podcast Host Email & Sponsor Outreach Miner (On-Demand):** [`n8n/podcast-outreach-miner.json`](n8n/podcast-outreach-miner.json) — pulls verified host emails, guest booking status, and sponsor signals for B2B podcast outreach.

### How to Import
1. Open **n8n** → **Workflows** → **Import from File**.
2. Select [`n8n/sec-form-d-weekly-leads.json`](n8n/sec-form-d-weekly-leads.json) or [`n8n/podcast-outreach-miner.json`](n8n/podcast-outreach-miner.json).
3. Replace `YOUR_APIFY_TOKEN` in the HTTP Request node's `Authorization` header (`Bearer YOUR_APIFY_TOKEN`).
4. Run on demand or activate the schedule trigger to send enriched leads straight to your CRM or spreadsheet.
