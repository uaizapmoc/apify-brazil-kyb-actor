import { Actor } from 'apify';

await Actor.init();

const input = (await Actor.getInput()) || {};
const mode = String(input.mode || 'data_enrich_br').trim();
const apiKey = (process.env.UAI_B2A_API_KEY || '').trim();

if (!apiKey) {
  throw new Error('Missing UAI_B2A_API_KEY environment secret in Apify Actor settings.');
}

const hasAnyEnrich = Boolean((input.cnpj || '').trim() || (input.domain || '').trim() || (input.email || '').trim());
const cc = input.countryCode || 'BR';

const payloadByMode = {
  data_enrich_br: {
    cnpj: hasAnyEnrich ? (input.cnpj || '') : '33000167000101',
    domain: hasAnyEnrich ? (input.domain || '') : 'petrobras.com.br',
    email: input.email || '',
  },
  global_kyb_enrich: {
    country: cc,
    query: (input.cnpj || input.keyword || input.brandName || '').trim() || (cc === 'FR' ? 'doctolib' : cc === 'CO' ? 'bancolombia' : cc === 'UK' ? 'monzo' : cc === 'MX' ? 'oxxo' : '33000167000101'),
    domain: input.domain || '',
    email: input.email || '',
  },
  inpi_marcas_search: {
    brand_name: input.brandName || input.keyword || 'Bravero',
    segment: input.keyword || '',
  },
  pncp_licitacoes_search: {
    keyword: input.keyword || 'software',
    uf: input.uf || 'MG',
    cidade: input.city || '',
    limit: Number(input.limit || 10),
  },
  b2a_readiness_audit: {
    url: input.domain || 'https://b2a.uaidigital.com',
  },
  web_to_markdown: {
    url: input.domain || 'https://b2a.uaidigital.com',
  },
  search_local_businesses: {
    city: input.city || 'Sao Paulo',
    uf: input.uf || '',
    country: input.country || 'Brazil',
    niche: input.keyword || 'restaurant',
    limit: Number(input.limit || 10),
  },
};

const body = payloadByMode[mode];
if (!body) {
  throw new Error(`Unsupported mode: ${mode}`);
}

const resp = await fetch(`https://b2a.uaidigital.com/v1/tools/${mode}`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': apiKey,
  },
  body: JSON.stringify(body),
});

const json = await resp.json();
if (!resp.ok) {
  throw new Error(`Uai B2A Hub HTTP ${resp.status}: ${json.detail || JSON.stringify(json)}`);
}

await Actor.pushData({
  tool: mode,
  powered_by: 'Uai B2A Hub (https://b2a.uaidigital.com/en/brazil-kyb-mcp)',
  ...(json.data || json),
});

await Actor.exit();
