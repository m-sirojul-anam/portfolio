# Security hardening checklist

This site is a static GitHub Pages site behind Cloudflare (`sirojul.my.id`).
The report in `docs/vulnerabilities.json` (vvebin.com scan, 2026-12-28) lists
findings that fall into two groups: things that can be fixed in this
repository, and things that must be configured at Cloudflare / the DNS
registrar because GitHub Pages cannot set custom response headers or DNS
records.

## Fixed in this repository

| Finding (rule_id) | Fix |
| --- | --- |
| `DOM-MISSING-SRI` | Removed both external CDN dependencies: Tailwind CSS is now precompiled to `css/tailwind.css` (`npm run build:css`), and Plus Jakarta Sans is self-hosted as a variable WOFF2 in `assets/fonts/` with `css/fonts.css`. No third-party `script`/`stylesheet` remains. |
| `HDR-MISSING-CSP` (browser side) | `Content-Security-Policy` meta tag in `<head>` allows only `'self'` (plus `data:` images for the inline SVG favicon). All inline scripts and inline `style` attributes were moved to `js/theme-init.js`, `css/style.css` classes, and external stylesheets. Inline JSON-LD structured data is not executed so it is unaffected. |
| `HDR-MISSING-REFERRER-POLICY` (browser side) | `<meta name="referrer" content="strict-origin-when-cross-origin">`. |
| `HDR-MISSING-XCTO` (browser side) | `<meta http-equiv="X-Content-Type-Options" content="nosniff">` (browsers ignore this in meta, so the header is still needed at the edge). |
| AI readiness: `canonical_url`, `meta_description`, `structured_data_jsonld`, `organization_schema`, `same_as_profiles`, `faq_or_qa_schema` | Added canonical URL, shortened meta/OG/Twitter description to ≤170 characters, added Organization + Person + WebSite + FAQPage JSON-LD (`Organization.sameAs` → LinkedIn, GitHub), and added a visible bilingual FAQ section. |
| AI readiness: `llms_txt`, `ai_bot_access`, `content_signals` | Added `/llms.txt` and `/index.md`; `robots.txt` now carries `Content-Signal: search=yes, ai-input=yes, ai-train=no` and explicitly allows `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`. |

## Required at Cloudflare (response headers and TLS)

GitHub Pages ignores `_headers` / `_redirects` files, so the following must be
set in the Cloudflare dashboard for zone `sirojul.my.id`.

### SSL/TLS

- **SSL/TLS → Overview:** encryption mode **Full (strict)** (also covers the
  `INFRA-WAF-PROXY-DETECTED` note).
- **SSL/TLS → Edge Certificates → Always Use HTTPS:** **ON**
  (fixes `HTTP-NO-HTTPS-REDIRECT`).
- **SSL/TLS → Edge Certificates → HSTS:** enable with
  `max-age=31536000`, `includeSubDomains` (fixes `HDR-MISSING-HSTS`).
  Skip `preload` until every subdomain is HTTPS-only.

### Rules → Transform Rules → Modify response header

Create one rule matching hostname `sirojul.my.id` and "Set static" headers:

| Header | Value | Finding |
| --- | --- | --- |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'` | `HDR-MISSING-CSP`, `HDR-MISSING-CLICKJACKING` |
| `X-Frame-Options` | `SAMEORIGIN` | `HDR-MISSING-CLICKJACKING` |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` | `HDR-MISSING-HSTS` (only if not already sent by the HSTS toggle) |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | `HDR-MISSING-REFERRER-POLICY` |
| `X-Content-Type-Options` | `nosniff` | `HDR-MISSING-XCTO` |
| `Cross-Origin-Opener-Policy` | `same-origin` | `HDR-MISSING-COOP` |
| `Permissions-Policy` | `geolocation=(), microphone=(), camera=()` | `HDR-MISSING-PERMISSIONS-POLICY` |
| `Link` | `</llms.txt>; rel="describedby", </index.md>; rel="alternate"; type="text/markdown"` | `agent_link_headers` |

`frame-ancestors` is only honoured in a real HTTP header (browsers ignore it in
the `<meta>` CSP), which is why the header above repeats the meta policy and
adds `frame-ancestors 'self'`.

### AI crawlers and managed robots.txt

The scan reported AI bots blocked (`applebot-extended`, `bytespider`, `ccbot`,
`claudebot`, `google-extended`, `gptbot`, `meta-externalagent`) even though
the repository `robots.txt` only allows `/`. Cloudflare is injecting its
managed robots.txt / AI bot controls.

- In **Security → Bots / AI Crawl Control**, allow verified AI search and
  answer crawlers (`OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`,
  `Google-Extended`) for `sirojul.my.id`, and make sure Cloudflare does not
  prepend a blocking managed `robots.txt` ahead of the repository one.
- Keep `Content-Signal: search=yes, ai-input=yes, ai-train=no` in the served
  `robots.txt` (the repository file already has it).

### Content negotiation for agents (optional Worker)

GitHub Pages cannot serve Markdown based on `Accept: text/markdown` and cannot
send `Vary: Accept` (`markdown_for_agents`). A small Cloudflare Worker on the
`sirojul.my.id/*` route can do both without changing the static site:

```js
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const accept = request.headers.get("Accept") || "";
    if (url.pathname === "/" && accept.includes("text/markdown")) {
      const md = await fetch(new URL("/index.md", url));
      if (md.ok) {
        return new Response(md.body, {
          headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "Vary": "Accept",
          },
        });
      }
    }
    const response = await fetch(request);
    if ((request.headers.get("Accept") || "").includes("text/html")) {
      const headers = new Headers(response.headers);
      headers.append("Vary", "Accept");
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    }
    return response;
  },
};
```

## Required in DNS (Cloudflare DNS and registrar)

| Finding | Record / action |
| --- | --- |
| `DNS-MISSING-SPF` | TXT on `sirojul.my.id`: `v=spf1 -all` (if the domain never sends email) or your real mail providers. |
| `DNS-MISSING-DMARC` | TXT on `_dmarc.sirojul.my.id`: `v=DMARC1; p=quarantine; rua=mailto:ojulanam@gmail.com;` (use a mailbox you actually read; `p=reject` once confident). |
| `DNS-MISSING-CAA` | CAA on `sirojul.my.id`: include the CAs Cloudflare uses for the certificate — Google Trust Services (`0 issue "pki.goog"`) and Let's Encrypt (`0 issue "letsencrypt.org"`) — plus `0 iodef "mailto:ojulanam@gmail.com"`. |
| `DNS-NO-DNSSEC` | Cloudflare DNS → Settings → Enable DNSSEC, then add the DS record at the registrar and wait for propagation. |

After deploying and applying the dashboard/DNS changes, re-run the scan.
