# P04 — Dataset-Specific Licence and Provenance Verification (Kaggle/HF/public datasets)

Checked: 2026-12-23. Verification status: **NOT_VERIFIED**. Collection allowed: **NO**.
No dataset downloaded, scraped, collected, modified, or used for training. Platform access was not treated as permission.

## Scope
Reviewed candidate Indian-internship-related datasets on Kaggle/HF and checked data.gov.in for a matching GODL internship-listing dataset. Only metadata/dataset cards/official licence pages were inspected.

## Official policy/licence references (reviewed)
- Kaggle Terms of Use: https://www.kaggle.com/terms/ (effective 2025-06-22; official text previously reviewed) — prohibits crawling/scraping/spidering and copying/storing significant Content; internal personal non-commercial use limits.
- Kaggle License Disclaimer: https://www.kaggle.com/page/license-disclaimer/ — user responsible for dataset licence compliance.
- Kaggle Datasets docs: https://www.kaggle.com/docs/datasets
- Hugging Face Terms of Service: https://huggingface.co/terms-of-service (direct fetch 200)
- Hugging Face repository licences: https://huggingface.co/docs/hub/repositories-licenses
- Internshala Terms: https://internshala.com/terms/ (P01 blocker; prohibits scraping/ML training/dataset compilation without SEPL written consent + formal agreement)
- Internshala robots.txt: https://internshala.com/robots.txt (P01 blocker)
- ODbL 1.0: https://opendatacommons.org/licenses/odbl/1-0/ (direct fetch 200)
- CC0 1.0 legal code: https://creativecommons.org/publicdomain/zero/1.0/legalcode.en (direct fetch 200)
- CC BY 4.0 legal code: https://creativecommons.org/licenses/by/4.0/legalcode.en (direct fetch 200)
- data.gov.in/GODL: https://www.data.gov.in/Godl (official page; GODL only applies to datasets actually licensed under it)

## Dataset-specific checks (metadata/page review only)

### P04-D01 Kaggle jayaantanaath/internship-opportunities-in-india-2025 (MIT)
- Official page: https://www.kaggle.com/datasets/jayaantanaath/internship-opportunities-in-india-2025
- Claimed provenance: "collected from Internshala (2025) using web scraping techniques" (dataset description).
- Verdict: **NOT APPROVED**. Internshala-scraped provenance conflicts with P01 (SEPL consent+agreement required; robots disallow). MIT does not cure upstream source-ToS/third-party rights issues.

### P04-D02 Kaggle everydaycodings/internship-opportunities-dataset (CC0)
- Official page: https://www.kaggle.com/datasets/everydaycodings/internship-opportunities-dataset
- Claimed provenance: "Data is scraped from the website https://internshala.com".
- Verdict: **NOT APPROVED**. Direct Internshala scrape; P01 conflict; CC0 cannot legalise source-ToS-violating/third-party content.

### P04-D03 Kaggle bringeshchowdavarapu/datascience-interns-in-internshala-2024 (CC0)
- Official page: https://www.kaggle.com/datasets/bringeshchowdavarapu/datascience-interns-in-internshala-2024
- Provenance: Internshala implied by title; method/source details not fully documented.
- Verdict: **NOT APPROVED**. Unverified Internshala-derived provenance + P01 conflict.

### P04-D04 Kaggle deepakkumar9615/indian-engineering-internship-skills-dataset-2026 (CC0)
- Official page: https://www.kaggle.com/datasets/deepakkumar9615/indian-engineering-internship-skills-dataset-2026
- Provenance: "collected from Indian internship postings"; no specific source/URLs/method/permission.
- Verdict: **NOT APPROVED**. Source undisclosed; cannot verify rights, PII absence, or ToS compliance.

### P04-D05 Kaggle sumitdon/internshala-internships (CC0)
- Official page: https://www.kaggle.com/datasets/sumitdon/internshala-internships
- Provenance: scraped Internshala internships; scraper repo referenced.
- Verdict: **NOT APPROVED**. Direct Internshala scrape; P01 conflict.

### P04-D06 Kaggle vivekkapri/internship-company-india (CC0)
- Official page: https://www.kaggle.com/datasets/vivekkapri/internship-company-india
- Provenance: scraped via Playwright from public internship listings; company-level records.
- Verdict: **NOT APPROVED**. Unspecified sources/ToS; not internship-listing field-complete for Phase 2.

### P04-D07 HF mxnce/internships / Headcount Labs internships snapshot (ODbL 1.0)
- Official page: https://huggingface.co/datasets/mxnce/internships
- README/raw: https://huggingface.co/datasets/mxnce/internships/raw/main/README.md
- Provenance: Headcount Labs global snapshot (2026-10-19) from employers' public hiring systems/ATS/careers pages/public government job exchanges; 150,057 rows total; 3,863 in India (2.6%); posting URLs included; no job description text. Card states only postings whose source terms allow redistribution are included.
- Licence: ODbL 1.0 (DbCL stated for own values); job description/employer content not licensed by publisher.
- Verdict: **NOT APPROVED** (conditional licence framework only). Upstream per-source redistribution permission is not independently verifiable here; ODbL share-alike/attribution/keep-open obligations require legal review; employer content rights remain; schema not Phase-2-complete (no descriptions; India subset small/not verified as Indian internships with required fields).

### P04-D08 HF logiover/internshala-scraper-sample-data (CC BY 4.0)
- Official page: https://huggingface.co/datasets/logiover/internshala-scraper-sample-data
- README/raw: https://huggingface.co/datasets/logiover/internshala-scraper-sample-data/raw/main/README.md
- Provenance: Apify sample scraped from Internshala.com (50 rows); card warns source websites retain own terms of service.
- Verdict: **NOT APPROVED**. Internshala-scraped; P01 conflict; CC-BY cannot override source rights.

### P04-D09 HF ShaikFayaz042/indian-tech-career-intelligence-2026 (MIT) [excluded]
- Official page: https://huggingface.co/datasets/ShaikFayaz042/indian-tech-career-intelligence-2026
- Provenance: aggregated from public career sources/platforms/portals/open datasets; no source list.
- Verdict: **NOT APPROVED / EXCLUDED**. Undisclosed multi-source provenance; rights unverifiable.

### P04-D10 data.gov.in (GODL portal) [no matching dataset]
- Official portal: https://www.data.gov.in/ ; GODL: https://www.data.gov.in/Godl
- Observation: inspected NCS catalog is aggregate employment statistics, not internship listings with required fields. No specific GODL-licensed Indian internship listing dataset identified.
- Verdict: **NOT APPROVED**. No suitable dataset identified; any future candidate requires per-dataset GODL/licence + provenance + field verification.

## Additional authorised-source search (2026-12-23)
Searched official government open-data portal (data.gov.in/GODL + NCS catalog), academic research repository (IEEE DataPort), and new Kaggle candidates not in prior 10. No downloads/scraping.

- IEEE DataPort "Internship Cohort Dataset 2026" (DOI 10.21227/tsc7-8587, CC BY 4.0, 721 anonymised cohort records): licence permits reuse with attribution, but dataset is NOT internship-listing/Phase-2-field-suitable (missing title/company/description/skills text/eligibility/stipend/deadline; cohort metadata only). Login required; provider withheld; not downloaded. => conditionally authorised by licence but NOT USABLE / NOT APPROVED for Phase 2.
- data.gov.in/GODL: framework allows reuse for specific GODL-licensed datasets with attribution/exemptions; no matching Indian internship-listing dataset with required fields identified (NCS/INSPIRE are aggregate stats). => no conclusive matching dataset.
- AICTE portal: official but Terms prohibit automated collection/reuse without permission (P03). New Kaggle dataset scraped from AICTE portal is NOT authorised.
- New Kaggle Internshala-scraped candidate: P01 conflict; NOT authorised.

See `p04_authorised_source_shortlist.csv` and `source_permission_verification_report_p04_authorised_source_search.md`.

## Permission pathway & feasibility assessment (2026-12-23)
- Documented official contact/permission channels (no contact made): Internshala/SEPL contact page (university.relations@internshala.com, vikram@internshala.com; postal address Gurugram) and ToS-required "prior written consent + separate formal agreement" for extraction/ML; AICTE portal helpdesk/terms contact (internship@aicte-india.org, 011-29581423, portal footer address).
- Prepared **draft-only** permission requests (not sent): `data/phase2/governance/permission_request_drafts/P04_AICTE_permission_request_draft.md`, `data/phase2/governance/permission_request_drafts/P04_Internshala_SEPL_permission_request_draft.md`.
- Assessed institutional feasibility: voluntary student-profile/resume collection (P07) is the lowest-risk lawful pilot *after* ethics/IRB + DPDP consent; internship listing side remains blocked without source-owner written permission/authorised export. No compliant bulk route approved.
- Report: `data/phase2/governance/source_owner_permission_pathway_p04.md`.

## Conclusion
- Verified permissions: **NONE**.
- Conditionally permissible but not cleared: **NONE for collection** (D07/D10 require further verification and are not approved).
- Not approved/blocked: **D01-D06, D08-D09** (and D07/D10 not approved).
- P04 remains **NOT_VERIFIED** and **collection_allowed=NO**.
