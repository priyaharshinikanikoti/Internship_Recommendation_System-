# P01 — Internshala: authoritative policy evidence

Checked: 2026-12-22. Verification status: **NOT_VERIFIED**. Collection allowed: **NO**.
No signed SEPL agreement or written permission exists. These notes record official policy restrictions only; they are NOT a permission grant.

## Official URLs (directly fetched and read, HTTP 200)
- https://internshala.com/terms/ — Internshala Terms and Conditions (Scholiverse Educare Private Limited, "SEPL")
- https://internshala.com/robots.txt — robots.txt (live 2026-12-22)
- https://internshala.com/privacy/ — Privacy Policy (incorporated into Terms by reference)

## Verified clauses (short verbatim excerpts)
1. Terms, section titled "Prohibition on Use of Website Data for AI and Machine Learning Model Training":
   > "You are expressly prohibited from using automated systems, software, bots, spiders, scripts, or manual processes to access, extract, scrape, crawl, data mine, reproduce, redistribute, or copy any content... for purposes including but not limited to, developing, training, fine-tuning, validating, or enhancing machine learning models... without obtaining prior written consent from SEPL and entering into a separate formal agreement explicitly permitting such use. You further agree not to archive, cache, compile into datasets, or otherwise share our data or content with any third parties for the aforementioned prohibited purposes."
2. robots.txt, `User-Agent: *` includes `Disallow: /*,*`, `Disallow: /*?*`, `Disallow: /api/`, `Disallow: /internship/details/`, `Disallow: /internship/search/`, `Disallow: /job/details/`, `Disallow: /job/search/`; AI/LLM user agents (e.g. `GPTBot`) have `Disallow: /`.

## Effect
- Research use: **PROHIBITED** without SEPL prior written consent + separate formal agreement.
- Automated access: **PROHIBITED** (ToS and robots.txt).
- Storage / modification / dataset compilation: **PROHIBITED** without written agreement.
- ML/DL training or validation: **EXPLICITLY PROHIBITED** without written agreement.

## Written permission / institutional approval required
Prior written consent from SEPL and a separate formal agreement explicitly permitting the fields, storage, and ML/DL use; archive the signed document with a `permission_reference` and complete second-person review before `collection_allowed=YES`. Institutional ethics review additionally required.

## Remaining uncertainties
Whether SEPL would grant a research agreement and its scope/fields/duration/storage/redistribution terms; provenance of the existing 6,585 raw listing links in `data/raw/internshala_real_listings.csv` is not established by these terms.
