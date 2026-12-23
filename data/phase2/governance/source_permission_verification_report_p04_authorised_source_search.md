# P04 – Authorised Indian Internship Dataset Source Identification (Search Report)

**Date:** 2026-12-23  
**Scope:** P04 only. Additional-source identification/search; no download/scrape/collection/modification/training.  
**Baseline:** Existing P04 verification (`source_permission_verification_report_p04.md`, `p04_dataset_licence_verification.csv`) and permission register (P04 remains `NOT_VERIFIED`, `collection_allowed=NO`).

## Objective
Identify legitimate Indian-internship dataset sources prioritising official government open-data portals, academic research repositories, and organisations explicitly authorising research reuse; verify publisher/provenance/licence/source permissions; confirm whether research use, storage, modification, redistribution, and ML/DL training are permitted.

## Sources reviewed (new; not repeating prior 10 unless noted)
See evidence matrix: `data/phase2/governance/p04_authorised_source_shortlist.csv`.

| ID | Source | Type | Licence / permission evidence | Field coverage for Phase 2 (title/description/skills/eligibility/education/location/stipend/duration/deadline/company) | Permission status | Decision |
|---|---|---|---|---|---|---|
| P04-S01 | IEEE DataPort: Internship Cohort Dataset 2026 (Domains, Institutions and Onboarding Records from India) — https://ieee-dataport.org/documents/internship-cohort-dataset-2026-domains-institutions-and-onboarding-records-india | Academic research repository | CC BY 4.0 declared on page (licence URL https://creativecommons.org/licenses/by/4.0/). README states anonymised records shared with data provider permission (provider name withheld) but no signed permission artifact archived. | **Poor / not suitable**: domain, institution, state/region, dates/duration, onboarding/profile indicators, skills count; **missing** internship title, company, description_text, required_skills text, eligibility/education, stipend, application_deadline, per-record source links. | **Conditionally authorised by licence, but NOT usable for Phase 2** | **NO COLLECTION** (not field-suitable; IEEE login required for download; no download performed) |
| P04-S02 | data.gov.in OGD Platform India (GODL catalog search) — https://www.data.gov.in/ ; GODL https://www.data.gov.in/Godl | Official government open-data portal | GODL permits lawful reuse/adaptation/derivative works (incl. ML/DL) for datasets actually licensed under GODL, with attribution; exemptions include personal information, sensitive/non-shareable data, third-party IP, etc. | **No matching dataset identified**. Searched catalogs show aggregate stats (NCS/education/employment/INSPIRE counts), not internship listing records. | **No conclusively authorised matching dataset identified** | **NO COLLECTION** |
| P04-S03 | AICTE Internship Portal — https://internship.aicte-india.org/terms-and-conditions | Government/institutional portal | P03-verified terms prohibit automated collection of other users' data and restrict reuse; portal content/IP owned by AICTE/licensors. | Unknown/irrelevant because reuse not authorised. | **Not authorised** | **EXCLUDE** |
| P04-S04 | NCS catalog on data.gov.in — https://www.data.gov.in/catalog/national-career-service-ncs | Official government open-data catalog | NDSAP/GODL framework (per-resource verification required). | **None** for Phase 2 listing fields (aggregate registration/vacancy counts only). | **Authorised framework but not relevant** | **EXCLUDE (irrelevant)** |
| P04-S05 | Kaggle `arnavlatiyan/aicte-government-internship-dataset` (new candidate) — https://www.kaggle.com/datasets/arnavlatiyan/aicte-government-internship-dataset | Public dataset repo (Kaggle) | MIT declared on Kaggle metadata; but card states collected from official AICTE Internship Portal. | Partial (title/company/location/stipend/duration/start/openings/apply-by; description/skills/eligibility not confirmed). | **Not authorised** (source ToS conflict with AICTE P03; no AICTE permission) | **EXCLUDE** |
| P04-S06 | Kaggle `deepakmittal03/internshala-internships-dataset` (new candidate) — https://www.kaggle.com/datasets/deepakmittal03/internshala-internships-dataset | Public dataset repo (Kaggle) | MIT declared on Kaggle metadata; card states collected from Internshala. | Partial (includes title/skills/description/location/stipend/duration) but rights blocked. | **Not authorised** (P01 Internshala ToS/robots conflict; no SEPL permission) | **EXCLUDE** |

## Shortlist of genuinely authorised dataset sources (conclusive)
**None.** No source was found that is simultaneously (a) legitimately authorised for research reuse, storage, modification, redistribution, and ML/DL training with conclusive evidence, and (b) field-suitable for Phase 2 Indian internship enrichment.

### Closest candidate (not approved for collection/use)
- **P04-S01 (IEEE DataPort, CC BY 4.0)** — only candidate with an explicit open licence allowing research reuse/modification/redistribution/derivative works subject to attribution. **Rejected for Phase 2 collection/use** because it is not an internship-listing dataset and lacks required fields (no description/skills text/eligibility/education/stipend/deadline/company/title-level posting data), requires login access, provider is withheld, and no signed permission/provenance package is archived. If ever considered later, it would need field-suitability justification, access/licence review, attribution plan, and explicit user approval; but it does **not** satisfy Phase 2 enrichment requirements.

### Official portals assessed
- **data.gov.in (GODL):** authorised framework exists, but no matching Indian internship listing dataset identified.
- **AICTE portal:** official source but not authorised for automated collection/reuse under verified Terms (P03).
- **NCS:** authorised open-data catalog framework but aggregate statistics only.

## Exclusions (reasons)
- Internshala-scraped/derived datasets: P01 conflict (SEPL consent + formal agreement required; robots disallow).
- AICTE-portal-scraped dataset (S05): P03 conflict.
- Unclear provenance / undisclosed source / third-party rights risk: excluded.
- Aggregate-only government catalogs: irrelevant to required listing fields.

## Status / gate
- P04 remains **`NOT_VERIFIED`**.
- `collection_allowed` remains **`NO`**.
- No permission status changed without conclusive evidence.
- No datasets downloaded/scraped/collected/modified/trained on.

## Recommended next lawful path (governance only)
1. Seek written SEPL agreement for Internshala (P01) OR written AICTE permission for portal data (P03), with explicit ML/DL/storage/modification scope.
2. If using data.gov.in, identify a *specific* GODL-licensed internship-listing dataset and verify dataset-level metadata, attribution, exemptions, and field coverage before any download.
3. For any academic dataset (e.g., IEEE DataPort), require field-suitability + licence + provenance + access terms + archived evidence + second-person review before consideration.
