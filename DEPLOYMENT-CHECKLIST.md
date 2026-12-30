# OptiRev Production Deployment Checklist (short version)

Full detail in `README.md`.

## Before deploy
- [ ] Owner confirms [CONFIRM] items: pricing, US phone, proof/testimonials, team, terms, legal review
- [ ] Code pushed to GitHub branch `production-nextjs-v1` (main/live untouched)
- [ ] Resend account + domain verified; API key ready
- [ ] GA4 + Search Console accounts ready

## Vercel
- [ ] Import GitHub repo/branch into Vercel (Next.js preset)
- [ ] Set env vars: `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `LEAD_TO_EMAIL`,
      `LEAD_FROM_EMAIL`, optional `NEXT_PUBLIC_GA_ID`, Turnstile keys
- [ ] Preview deploy reviewed: pages, mobile, forms, calculator, logo
- [ ] Test lead email received

## DNS cutover
- [ ] Current DNS inventoried/exported (A, CNAME, MX, SPF, DKIM, DMARC)
- [ ] TTL lowered 24–48h before
- [ ] Add domains in Vercel; copy exact DNS records from Vercel dashboard
- [ ] Change ONLY web records; never touch MX/SPF/DKIM/DMARC
- [ ] Verify apex + www + SSL; test email send/receive
- [ ] Rollback records saved; old hosting kept until verified

## After launch
- [ ] Search Console domain verified; sitemap submitted
- [ ] Bing Webmaster imported; GA4 realtime confirmed
- [ ] Old URLs + redirects checked; schema validated
- [ ] Monitor leads, indexing, errors for 72 hours, then weekly
