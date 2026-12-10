# MOVIGO

MOVIGO is an early-career cybersecurity portfolio for Movigo, a final-year Computer Science and Engineering student specializing in Cybersecurity. It covers network defense, cloud security, and practical software projects.

## Features

- Responsive navigation, eight App Router route patterns, three project case studies, and a custom 404
- Interactive Three.js network globe with a static illustration for reduced motion and unavailable WebGL
- Skills explorer, academic and internship timelines, and editable credential cards
- MOVI AI assistant with current-session history, suggestions, and a configurable server-side LLM
- Zod-validated contact form with server-side Resend delivery
- Resume PDF download and approved profile links when supplied
- Canonical and social metadata, sitemap, robots, and Person and WebSite structured data

## Technology and folders

| Area | Location and stack |
| --- | --- |
| Routes and API | app/ · Next.js App Router, React, TypeScript, Zod |
| Interface | components/ and app/globals.css · Tailwind CSS, Lucide, Motion, local Inter and Space Grotesk fonts |
| Globe | components/globe*.tsx · Three.js, React Three Fiber, Drei |
| Content | data/portfolio.ts, public/ |
| Providers and requests | lib/ · OpenAI SDK, Upstash Redis, Resend HTTP API |
| Response headers | proxy.ts, next.config.ts |
| Verification | tests/, playwright.config.ts, .github/workflows/ci.yml |

## Local setup

Use Node.js 22 or later.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Copy .env.example to .env.local before adding credentials. Restart the server after environment changes.

| Environment variable | Purpose |
| --- | --- |
| SITE_URL | Public HTTPS origin, without a trailing slash. Required for production indexing. |
| ENABLE_ANALYTICS | Set to true and enable Web Analytics in Vercel for production page views. |
| AI_PROVIDER | Defaults to openai. Extend the interface in lib/assistant.ts to add other protocols. |
| AI_API_KEY | Server-side LLM API key. |
| AI_MODEL | Model supporting JSON responses. Defaults to gpt-4.1-mini. |
| AI_BASE_URL | Optional trusted OpenAI-compatible API base, typically ending in /v1. |
| UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN | Shared Redis REST credentials required by deployed endpoints. |
| RATE_LIMIT_SECRET | Random HMAC secret. Generate with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. |
| ASSISTANT_RATE_LIMIT, ASSISTANT_GLOBAL_LIMIT | Per-visitor and global requests per minute. Defaults to 8 and 60. |
| CONTACT_RATE_LIMIT, CONTACT_GLOBAL_LIMIT | Per-visitor and global requests per ten minutes. Defaults to 3 and 20. |
| RESEND_API_KEY, CONTACT_FROM, CONTACT_TO | Resend sending key, verified sender address, and destination inbox. |

### MOVI AI

Set the key and model for the selected endpoint. The model receives approved portfolio facts and the last eleven conversation turns and selects a topic. A Zod allowlist validates the topic and the server returns the corresponding approved text. Unknown requests direct visitors to Contact. Without a key, suggested questions use preset answers when the rate limiter is available. The widget identifies this limited mode. A reload clears the conversation held in browser memory. The configured provider may apply its own data retention policy.

### Contact email

Verify a domain and sender in Resend. Set CONTACT_FROM to an address under that domain and CONTACT_TO to the receiving inbox. The form sends plain-text email with the visitor's email as Reply-To. Success indicates acceptance for delivery. Check Resend delivery events and the destination inbox to confirm receipt.

## Development checks

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
npm audit --omit=dev
```

Playwright uses a separate development server and a local mock LLM. The email tests cover validation, spam, missing configuration, and throttling. Verify real email delivery, shared Redis, and the supplied PDF on the deployed application.

## Security architecture

The site uses a per-request script nonce, same-origin resources, blocked framing, MIME sniffing protection, a referrer policy, and HSTS on production builds. Nonce-bearing documents render per request and use a private, no-store cache policy. Development enables script evaluation for Next.js diagnostics. Inline styles support framework and animation styling. Analytics is opt-in.

API routes check JSON content type and browser origin, cap streamed bodies, and apply strict schemas. Contact uses bounded plain text, a honeypot, and explicit provider success checks. Provider requests have timeouts. Keys stay on the server. Errors avoid provider payloads. Redis uses atomic visitor and global counters with expiring keys. Production API requests return HTTP 503 if Redis is unavailable. Local development can use in-memory counters. Deployments outside Vercel share one visitor bucket until a trusted platform IP integration is added. Provider-side quotas can cap external costs independently of application traffic.

## GitHub and Vercel

Create an empty GitHub repository named movigo. Replace YOUR_GITHUB_USERNAME below.

```sh
git init -b main
git add .
git commit -m "Build MOVIGO cybersecurity portfolio"
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/movigo.git
git push -u origin main
```

1. In Vercel, choose **Add New → Project** and import the GitHub repository.
2. Choose the **Next.js** preset, repository root, and Node.js **22.x** or newer. Keep the default install and build commands.
3. In **Settings → Environment Variables**, add the Redis, LLM, and Resend settings for Production. Use separate Preview credentials if previews need those integrations.
4. Set the production branch to main under **Settings → Environments → Production → Branch Tracking**, then deploy. Linked pushes to main create production deployments. Pull requests from eligible branches create previews.
5. Set SITE_URL to the production HTTPS origin and redeploy. Preview environments disallow indexing.
6. Enable Web Analytics in the Vercel project if desired and set ENABLE_ANALYTICS=true for Production.
7. Verify /sitemap.xml, the project pages, live assistant responses, and email delivery.

## Update content

- Set the approved email, LinkedIn, and GitHub profile values in data/portfolio.ts.
- Place the supplied PDF at public/resume/movigo-resume.pdf and set profile.resume to /resume/movigo-resume.pdf.
- Add confirmed project details, repository and demo URLs, and real screenshots under public/projects/. Use site-relative screenshot paths and descriptive alternative text.
- Add confirmed internship responsibilities and verified credentials in the content module. Place certificate images under public/certificates/.
- Update the approved topics in lib/assistant.ts when adding another area the assistant can discuss.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Assistant returns limited-mode answers | Set AI_API_KEY and verify JSON support for the selected model. |
| Deployed API returns 503 | Verify Redis credentials and the HMAC secret, then provider configuration. |
| Contact returns 502 | Check Resend events and verify sender, recipient, and key permissions. |
| Globe shows a still image | Check WebGL 2 availability and the reduced-motion preference. |
| Resume or profile links show pending | Add the approved files and values to the content module. |
| Sitemap is empty | Set the Production SITE_URL and redeploy. |
