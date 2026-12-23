# P04 — Dataset-Specific Licence and Provenance Verification Report

**Project:** Design and Evaluation of a Machine Learning-Based Internship Recommendation System for Predictive Decision Support
**Verification date:** 2026-12-23
**Scope:** P04 only (licensed academic/public datasets: Kaggle / Hugging Face / university repositories). P01–P03 and P05–P08 were NOT changed.
**Method:** Official dataset-page metadata/cards and official licence texts reviewed only. **No dataset was downloaded, scraped, collected, modified, or used for training.** No platform access was treated as permission.

## Baseline (unchanged)
- `permission_register.csv` P04 was `NOT_VERIFIED`, `collection_allowed=NO` before this task.
- P01 remains an authoritative blocker: Internshala ToS prohibits scraping/manual extraction, dataset compilation/archiving, and ML/AI training/fine-tuning/validation/enhancement without prior written SEPL consent + separate formal agreement; robots.txt disallows relevant listing/search/API paths.
- Kaggle ToS (official): prohibits crawling/scraping/spidering and copying/storing significant Content; dataset-specific licence governs use but user is responsible for compliance (License Disclaimer). HF ToS: downloaded content is subject to accompanying licence/ToS.

## Official licence references reviewed (direct fetch 200)
- ODbL 1.0: https://opendatacommons.org/licenses/odbl/1-0/
- CC0 1.0 legal code: https://creativecommons.org/publicdomain/zero/1.0/legalcode.en
- CC BY 4.0 legal code: https://creativecommons.org/licenses/by/4.0/legalcode.en
- HF dataset cards/README raw pages reviewed for candidate records (see evidence table).
- Kaggle dataset pages reviewed via page metadata/description (JS-rendered; no download).

## Candidate dataset verification (10 reviewed)

| ID | Dataset (official page) | Publisher (unverified identity unless stated) | Claimed provenance / original source | Licence (declared) | Research use | Storage/modification | Redistribution | ML/DL training | Provenance status | Permission status |
|---|---|---|---|---|---|---|---|---|---|---|
| P04-D01 | Kaggle: Internship Opportunities in India (2025) — https://www.kaggle.com/datasets/jayaantanaath/internship-opportunities-in-india-2025 | jayaantanaath | Card states “collected from Internshala (2025) using web scraping techniques”; 8 Indian cities + remote; 8,485 rows. Original source stated as Internshala. | MIT (Kaggle metadata) | Conditional on licence BUT BLOCKED by source terms | Conditional BUT BLOCKED | Conditional BUT BLOCKED | **Blocked by source terms** | Unverified, high-risk (Internshala-scraped) | **NOT APPROVED** |
| P04-D02 | Kaggle: Internship Opportunities Dataset — https://www.kaggle.com/datasets/everydaycodings/internship-opportunities-dataset | Kumar Saksham / everydaycodings | Card states “data is scraped from the website https://internshala.com”. | CC0 (Kaggle metadata) | Conditional BUT BLOCKED | Conditional BUT BLOCKED | Conditional BUT BLOCKED | **Blocked by source terms** | Unverified, high-risk (Internshala-scraped) | **NOT APPROVED** |
| P04-D03 | Kaggle: Datascience interns in internshala 2024 — https://www.kaggle.com/datasets/bringeshchowdavarapu/datascience-interns-in-internshala-2024 | Bringesh Chowdavarapu | Name/card indicates Internshala DS interns; collection method/source URL not fully documented. | CC0 (Kaggle metadata) | Unknown/BLOCKED | Unknown/BLOCKED | Unknown/BLOCKED | **Blocked (source/provenance unknown)** | Unverified, high-risk | **NOT APPROVED** |
| P04-D04 | Kaggle: Indian Engineering Internship Skills Dataset 2026 — https://www.kaggle.com/datasets/deepakkumar9615/indian-engineering-internship-skills-dataset-2026 | Deepak | Card states “collected from Indian internship postings” but no specific source platform/URLs/method/permission. | CC0 (Kaggle metadata) | Unknown | Unknown | Unknown | **Unknown** | Unverified (source undisclosed) | **NOT APPROVED** |
| P04-D05 | Kaggle: Internshala internships — https://www.kaggle.com/datasets/sumitdon/internshala-internships | SUMIT / sumitdon | Card states internships posted on Internshala; scraped datetime; references scraper repo. | CC0 (Kaggle metadata) | Conditional BUT BLOCKED | Conditional BUT BLOCKED | Conditional BUT BLOCKED | **Blocked by source terms** | Unverified, high-risk (Internshala-scraped) | **NOT APPROVED** |
| P04-D06 | Kaggle: INTERNSHIP_COMPANY_INDIA — https://www.kaggle.com/datasets/vivekkapri/internship-company-india | Vivek Kapri | Card states scraped from publicly available internship listings via Playwright; GitHub repo referenced; company-level records (not internship listings). | CC0 (Kaggle metadata) | Unknown | Unknown | Unknown | **Not relevant/unknown** | Unverified (source undisclosed) | **NOT APPROVED** (also not field-suitable) |
| P04-D07 | HF: Headcount Labs internships snapshot — https://huggingface.co/datasets/mxnce/internships | Headcount Labs / mxnce | README states global snapshot (2026-10-19) from employers’ public hiring systems/ATS/careers pages/public gov job exchanges; 150,057 rows; 3,863 India (2.6%); posting URLs included; no job description text. | ODbL 1.0 (DbCL stated for own values); employer job content not licensed by publisher | Conditional | Conditional with ODbL obligations (attribution/share-alike/keep open) | Conditional with ODbL obligations | **Conditional but NOT CLEARED** | Partially documented but unverified per-posting | **NOT APPROVED** |
| P04-D08 | HF: Internshala Internship & Jobs Scraper sample data — https://huggingface.co/datasets/logiover/internshala-scraper-sample-data | logiover / Apify sample | Card states sample scraped from Internshala.com via Apify actor; 50 rows; warns source websites retain own terms and downstream users responsible for compliance. | CC BY 4.0 (HF metadata) | Conditional BUT BLOCKED | Conditional BUT BLOCKED | Conditional BUT BLOCKED | **Blocked by source terms** | Unverified, high-risk (Internshala-scraped) | **NOT APPROVED** |
| P04-D09 | HF: Indian Tech Career Intelligence 2026 (1M) — https://huggingface.co/datasets/ShaikFayaz042/indian-tech-career-intelligence-2026 (mirror also seen) | Shaik Fayaz / Uzaib Saiyad (mirror) | Card states aggregated from public career sources/company pages/hiring platforms/internship portals/open datasets; no source list. | MIT (HF metadata) | Unknown | Unknown | Unknown | **Unknown** | Unverified (undisclosed multi-source aggregation) | **NOT APPROVED / EXCLUDED** |
| P04-D10 | data.gov.in (OGD India) catalog search for internship listings — https://www.data.gov.in/ (and NCS catalog observed) | Government of India / ministries (catalog-specific) | Official OGD portal; inspected NCS catalog is aggregate employment statistics, not internship listing records with required fields. | GODL/NDSAP (catalog-specific; must be verified per dataset) | Conditional only for a specific verified GODL dataset | Conditional + attribution | Conditional + attribution | Conditional only for verified GODL dataset | Official portal but no matching dataset identified | **NOT APPROVED** (no suitable dataset identified) |

## Required-field suitability check (Phase 2 target fields)
Required enrichment fields: `description_text`, `required_skills`, `eligible_degree`/eligibility, `minimum_cgpa`/eligibility, `duration_months`, `application_deadline` (plus Indian internship scope and provenance).

- D01/D02/D03/D05/D08: Internshala-scraped; may contain some listing fields but **source-permission blocked** and provenance not verifiable to SEPL permission.
- D04: source undisclosed; field provenance unverifiable.
- D06: company-level dataset, not internship listings; missing required listing fields.
- D07 (Headcount Labs ODbL): global snapshot; India subset is only ~2.6% (3,863 rows) and schema lacks job description text and does not provide the Phase 2 Indian-internship eligibility/deadline/skills schema in a verified way. ODbL obligations and upstream rights remain unverified.
- D09: mixed tech career/internship aggregate with undisclosed sources; not a verified Indian internship listing source.
- D10: no matching GODL internship-listing dataset identified.

## Permission classification (conclusive)
- **Verified permissions (ready for collection):** NONE.
- **Conditionally permissible (requires further written/licence/provenance verification before any download):** D07 only at licence-framework level (ODbL) *but still NOT cleared* due to upstream source-term verification, ODbL obligations, employer-content rights, and field-suitability gaps; D10 only if a specific GODL internship-listing dataset is later identified and verified.
- **Not approved / blocked:** D01, D02, D03, D04, D05, D06, D08, D09 (and D07/D10 remain not approved for collection).

## Final P04 determination
- **P04 status:** `NOT_VERIFIED`
- **`collection_allowed`:** `NO`
- **Approved datasets for collection:** 0
- **Data downloaded/scraped/collected/modified/trained on:** 0

## Why no dataset is conclusive
1. **Source ToS conflict:** Internshala-scraped candidates (D01/D02/D03/D05/D08) directly conflict with P01 (SEPL written consent + formal agreement required; robots disallow relevant paths).
2. **Licence does not cure upstream rights:** CC0/CC-BY/MIT/ODbL declarations by uploaders do not grant rights over third-party content obtained in violation of source ToS or third-party IP.
3. **Provenance gaps:** Several datasets do not disclose verifiable original sources/URLs/permissions (D04/D06/D09).
4. **Field/scope gaps:** No candidate conclusively provides verified Indian internship records with required Phase 2 fields and cleared rights.
5. **Platform terms:** Kaggle/HF platform access is not permission; Kaggle prohibits scraping and requires licence compliance.

## Required before any P04 collection reconsideration
- Identify a specific dataset with verifiable Indian internship provenance and per-record/source traceability.
- Obtain/verify exact licence and source terms permitting research use, storage, modification, redistribution, and ML/DL training.
- Obtain written SEPL permission where Internshala is the source (or avoid Internshala-derived scraped datasets).
- Complete PII review, attribution/obligation review (e.g., ODbL share-alike), and second-person sign-off.
- Record permission_reference/licence/verified_on/verified_by/allowed_fields in `permission_register.csv` and archive evidence under `evidence/P04/`.
