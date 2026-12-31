# Brazil & Global KYB (BR · FR · CO · UK · MX) + INPI & B2A Tools

Official company registry verification and AI-readiness tools powered by **[Uai B2A Hub](https://b2a.uaidigital.com/en/global-kyb)**.

## What This Actor Does
- **Brazil KYB (`data_enrich_br`):** 73.3M Receita Federal CNPJ registry, QSA/UBO partners, share capital, passive DNS/MX/SPF/DMARC/SSL, public links, and 0–100 confidence score.
- **5-Country Official KYB (`global_kyb_enrich`):** Live government registries across **Brazil (BR)**, **France (FR — INSEE/Sirene)**, **Colombia (CO — RUES)**, **United Kingdom (UK — Companies House)**, and **Mexico (MX — DENUE/INEGI)** + global DNS/MX/SPF/DMARC/SSL.
- **INPI Trademark Search (`inpi_marcas_search`):** PT-BR exact, stem, and phonetic clearance on Brazil's official RPI gazette.
- **Live PNCP Tenders (`pncp_licitacoes_search`):** Real-time Brazilian government procurement searches (Law 14.133/21).
- **B2A Readiness Audit (`b2a_readiness_audit`):** 0–100 AI discoverability score (`/llms.txt`, `agent.json`, `mcp.json`, JSON-LD, AI crawler rules).
- **Web to Markdown (`web_to_markdown`)** & **Local Business Search (`search_local_businesses`)**.

## Setup
Set the secret environment variable `UAI_B2A_API_KEY` in Apify Actor Settings (get a free 25-credit key at [b2a.uaidigital.com/en](https://b2a.uaidigital.com/en)).

## Links
- Global KYB (5 Countries): https://b2a.uaidigital.com/en/global-kyb
- Brazil KYB MCP Plans ($29 / $99 mo): https://b2a.uaidigital.com/en/brazil-kyb-mcp
- Remote Streamable HTTP MCP: `https://b2a.uaidigital.com/mcp`
- Multilingual Telegram Bot: https://t.me/UaiB2AHub_bot
