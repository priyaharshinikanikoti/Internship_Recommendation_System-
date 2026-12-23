# P04 — Source-Owner Permission Pathway and Institutional Dataset Feasibility Assessment

**Date:** 2026-12-23  
**Scope:** Governance/planning only. No emails/forms sent. No data downloaded, scraped, collected, modified, or used for training.  
**Status gate:** All unapproved sources remain **NOT_VERIFIED** and **collection_allowed=NO** (P01–P07 unchanged; P08 excluded).

## 1) Evidence baseline (existing P01–P07)
- **P01 Internshala (SEPL):** ToS explicitly prohibits manual/automated extraction, scraping/crawling/data mining, copying/reproducing/redistributing/archiving/caching/compiling into datasets, and use of website data for developing/training/fine-tuning/validating/enhancing ML/AI models **without prior written consent from SEPL and a separate formal agreement explicitly permitting such use**. robots.txt disallows listing/detail/search/API paths. (Evidence: `evidence/P01/evidence_notes.md`, policy_evidence.csv)
- **P02 PM Internship Scheme / MCA:** MCA copyright/policies prohibit reproduction/storage/copying/archiving without prior express written consent; bulk downloads not intended; PMIS personal data purpose-limited. (P02 evidence)
- **P03 AICTE portal:** Terms prohibit collecting other users' data by automated means; applicant data only for selection/management; portal content/IP belongs to AICTE/licensors. Contact in terms/footer: internship@aicte-india.org. (P03 evidence)
- **P04 public datasets (Kaggle/HF/data.gov.in search):** No conclusive authorised + field-suitable Indian internship listing dataset found. Prior 10 candidates and 6 additional sources all NOT APPROVED / not usable; closest licence-authorised was IEEE DataPort CC BY 4.0 cohort metadata (not field-suitable). (P04 reports/shortlist)
- **P05 ATS/employers:** No third-party reuse/ML-DL permission; per-employer written permission required.
- **P06 institutional records:** DPDP Act/Rules apply; needs institutional agreement + consent + ethics/IRB.
- **P07 voluntary students:** DPDP consent/notice/withdrawal/erasure/guardian rules apply; consent template unapproved; no ethics/IRB.

## 2) Official contact channels and permission-request procedures

### A. Internshala / Scholiverse Educare Private Limited (SEPL) — P01
| Item | Evidence-backed detail |
|---|---|
| Official legal entity (per ToS) | Scholiverse Educare Private Limited ("SEPL") |
| Official policy URLs | Terms: https://internshala.com/terms/ ; Privacy: https://internshala.com/privacy/ ; robots: https://internshala.com/robots.txt |
| Official contact page | https://internshala.com/contact (fetched 2026-12-23, HTTP 200) |
| Contact channels (public) | Email: university.relations@internshala.com (university/college associations); pr@internshala.com (media/fest); vikram@internshala.com (for everything else). Address: Scholiverse Educare Pvt. Ltd., 901A/B, Iris Tech Park, Sector 48, Gurugram, Haryana, India - 122018. Working hours listed: Mon–Fri 10:00 AM–6:00 PM. Student/employer help centers also linked. |
| Permission procedure (required by ToS) | **Prior written consent from SEPL** AND **a separate formal agreement explicitly permitting such use** before any automated/manual extraction, copying/reproduction/redistribution, archiving/caching/compiling into datasets, or ML/AI training/fine-tuning/validation/enhancement. |
| Recommended request route (draft only) | Send a formal written request on institutional letterhead via university.relations@internshala.com (and/or vikram@internshala.com for escalation) asking for SEPL legal/compliance contact and a research data-use agreement. Do **not** access restricted paths or scrape while pending. |
| What NOT to do | Do not submit scraping scripts, do not use platform before written agreement, do not treat contact-page access as permission. |

### B. AICTE Internship Portal / AICTE — P03
| Item | Evidence-backed detail |
|---|---|
| Official portal | https://internship.aicte-india.org/ (fetched 2026-12-23, HTTP 200) |
| Official terms/privacy | Terms: https://internship.aicte-india.org/terms-and-conditions ; Privacy: https://internship.aicte-india.org/privacy-policy |
| Contact channels (official) | Email: internship@aicte-india.org (shown in portal footer/helpdesk and in Terms section 11 "Questions about these terms"). Helpdesk: 011-29581423 (Mon–Fri 9am–6pm IST), IVR 07314624949. Address shown: AICTE HQ, Nelson Mandela Marg, Vasant Kunj, New Delhi 110070 (portal footer). |
| Permission procedure (required by Terms) | Obtain **written permission/authorisation from AICTE** before any use beyond portal's permitted applicant/employer functions; Terms prohibit collecting other users' data by automated means and restrict applicant data to internship selection/management. A formal written request should specify exact data fields, purpose, security, non-redistribution, and ML/DL use. |
| Recommended request route (draft only) | Send formal request on institutional letterhead to internship@aicte-india.org, cc appropriate AICTE administration if advised by institution; request a written data-sharing/research permission decision and authorised data export/API route (if any). Do **not** scrape or collect other users' data. |
| What NOT to do | Do not use automated means to collect users' data; do not republish portal content; do not treat public visibility as licence. |

## 3) Exact permissions needed (must be explicit in any agreement/permission)

| Permission area | Internshala (P01) | AICTE portal (P03) | Minimum evidence required |
|---|---|---|---|
| Research use | Explicit written consent for named academic research project | Explicit written authorisation for named research purpose | Signed letter/agreement with project title, PI, institution, date |
| Data access method | Authorised export/API/manual delivery by SEPL (no scraping/crawling/bots) | Authorised export/API/manual delivery by AICTE (no automated collection of other users' data) | Written method, scope, rate/volume limits, contact point |
| Dataset compilation | Explicit permission to compile selected fields into a research dataset | Explicit permission to compile selected fields into a research dataset | Field list + allowed records/time window |
| Storage | Permission to store copies on controlled institutional systems for defined retention period | Same | Storage location, encryption/access control, retention, deletion date |
| Modification/cleaning | Permission to clean/normalise/transform for analysis | Same | Allowed transformations; prohibition on misrepresentation |
| ML/DL training | **Explicit ML/AI clause** (ToS requires prior written consent + separate formal agreement for training/fine-tuning/validation/enhancement) | Explicit ML/DL training/validation/evaluation permission (not covered by portal ToS) | Model/use types, whether weights/derivatives may be published, no model release containing raw personal data |
| Redistribution/publication | Explicit term: raw data NOT redistributable unless allowed; derived aggregates/paper results only as permitted | Same | What can be published (aggregates only vs. anonymised sample) and attribution |
| Third-party/source rights | Confirmation SEPL has right to grant permission for included content; handling of employer/third-party content | Confirmation AICTE authority for dataset and third-party content handling | Warranty/limitation clause; takedown process |
| PII/personal data | Exclude/minimise personal data; no student/applicant personal data without lawful basis | Applicant personal data restricted by terms/privacy; avoid PII or obtain lawful basis | Data minimisation plan; anonymisation; DPA/DPDP compliance |
| Attribution/provenance | Required citation/provenance statement | Required attribution/source statement | Exact citation text |
| Revocation/audit | Revocation, audit, breach notice terms | Same | Signed terms |

**Fields requested (minimum, if approved):** internship title, company/organisation (or anonymised ID), location, description_text, required_skills, eligibility/education/degree/branch, minimum_cgpa (if present), stipend, duration, application_deadline, posting/source URL or source ID, posted/observed date, source provenance. **No personal applicant/student data** from portals.

## 4) Permission-request drafts (prepared, NOT sent)
Drafts created under `data/phase2/governance/permission_request_drafts/`:
- `P04_AI CTE_permission_request_draft.md` (NOTE: filename contains space as created? No - should be clean) 
- `P04_Internshala_SEPL_permission_request_draft.md`

Both drafts are marked **DRAFT — DO NOT SEND — NO PERMISSION GRANTED** and require PI/institution/legal review before any sending.

## 5) Institutional feasibility assessment (original internship dataset collection study)

### Option A — Institution-supported original dataset collection (recommended lawful route if approved)
| Dimension | Assessment |
|---|---|
| Feasibility | **Potentially feasible** as a small, consented, institutionally governed study; **not currently approved/ready**. |
| What can be collected lawfully (if approved) | (1) Voluntary student/resume/profile features from consenting participants (P07 route). (2) Internship listing metadata obtained via authorised methods: written source-owner permission/API/export, employer-submitted listings, or manually curated public facts with documented source URLs and ToS review per source (no scraping where prohibited). (3) Observed application/outcome labels only via institutional/participant-provided records with agreements/consent. |
| Institutional approvals needed | PI/faculty supervisor approval; Institutional Ethics Committee/IRB review and written approval; department/placement-cell data-sharing approval (if institutional records used); legal/admin review of DPDP notice/consent/retention; designated data custodian. |
| Ethics/consent requirements | DPDP Act 2023 ss.4-6,8,9,17(2)(b) and DPDP Rules 2025 Rule 15/Second Schedule: free/specific/informed/unambiguous consent; clear notice; purpose limitation; easy withdrawal; erasure on withdrawal as applicable; guardian consent for minors; no decision specific to a Data Principal under research exemption unless separately justified. Existing templates: `student_consent_form_template.md`, `ethics_review_checklist.md` — **UNAPPROVED templates only**. |
| Data-protection safeguards | Collect minimum necessary fields; separate PII from ML dataset; pseudonymise IDs; encrypt at rest/in transit; role-based access; access log; no public posting of raw personal data; retention limit + deletion schedule; breach/withdrawal procedure; no third-party model training on identifiable data. |
| Expected field coverage (if study runs) | Student/profile side: strong (education, skills, projects, preferences, resume text) if participants provide. Internship side: **weak-to-moderate initially** unless source-owner permissions obtained; manual/authorised collection can capture title/company/location/stipend/duration/deadline/description/skills/eligibility but volume will be small. Outcome labels: sparse/noisy unless institution provides historical records under agreement. |
| Costs (known/unknown) | Known direct: staff/student time for consent, curation, annotation, QA (major). Storage: low (institutional storage). Unknown: legal review cost, ethics review timeline, any source-owner licensing fees (Internshala/AICTE/employers) — **unknown/not quoted**. No paid dataset purchase proposed. |
| Timeline risk | High for permissions (weeks–months, uncertain). Moderate for ethics approval. Moderate for small pilot collection. |

### Option B — Voluntary student contributions (P07) as primary data source
| Dimension | Assessment |
|---|---|
| Feasibility | **Feasible as a pilot** after ethics approval and consent; best for student-profile/resume features. |
| Required resume/profile features obtainable? | **Yes, if consented and provided:** education (degree/branch/CGPA), evidenced skills, projects, experience, preferences, de-identified resume text, target roles/locations. Can support content-based/profile matching features. |
| Missing for full recommender evaluation | Real internship listing corpus with verified permissions; observed application/click/selection outcomes; negative feedback. Without these, evaluation remains synthetic/weak. |
| Risks | Self-report bias; small sample; PII in resumes; withdrawal/erasure handling; minors require guardian consent. |
| Minimum sample (planning) | Pilot 30–50 consented participants for schema validation; 200+ for modest analysis (not a performance claim). |

### Option C — Legally compliant internship listing acquisition (no unauthorised scraping)
| Method | Legal/ToS posture | Feasibility | Coverage |
|---|---|---|---|
| Written SEPL agreement + authorised Internshala export/API | **Lawful only if SEPL grants written consent + formal agreement** | Low–medium (permission uncertain) | High if granted (large Indian listings) |
| Written AICTE permission + authorised export/API | **Lawful only if AICTE authorises** | Low–medium (permission uncertain) | Medium (government/portal internships) |
| Employer-submitted listings / placement-cell partnerships | Lawful with employer/institution agreement | Medium | Low–medium, localised |
| Manually curated public listing metadata where ToS allows, with per-source ToS/robots review and no automated crawling | **Case-by-case; prohibited for Internshala/AICTE/NSDC/PMIS by current evidence** | Low | Low, labour-intensive |
| data.gov.in GODL dataset (specific verified dataset) | Lawful only for dataset actually licensed under GODL | Low (no matching dataset found) | None currently identified |
| User-provided/consented internship links + manually extracted fields only where permitted | Conditional; must still respect source ToS/copyright | Low–medium | Low |

**No compliant bulk-collection route is currently approved.**

## 6) Feasibility conclusion / blockers
- **Conclusive authorised dataset source for Phase 2 enrichment:** none (P04 remains NOT_VERIFIED).
- **Main blockers:** (1) SEPL/Internshala explicit ToS prohibition on scraping/ML/dataset compilation without written consent+formal agreement. (2) AICTE/NSDC/PMIS/MCA restrictions on automated collection/reproduction/storage. (3) No verified GODL-licensed Indian internship listing dataset with required fields. (4) No institutional ethics/IRB approval, no signed consent, no data-sharing agreements. (5) Public datasets have provenance/source-rights/field-coverage gaps.
- **Cost blockers:** legal/permission negotiation time; ethics review; manual curation labour; unknown licensing fees.

## 7) Recommendation (most feasible lawful route)
**Recommended (phased, lawful):**
1. **Primary (lowest legal risk, controllable):** run an **institution-approved voluntary student-profile/resume contribution pilot** (P07 path) *after* ethics/IRB approval and DPDP-compliant consent. This yields genuine student-side features (education, skills, projects, experience, preferences, de-identified resume text) without scraping third-party portals.
2. **Parallel permission track (for listing side):** send/seek (after PI approval) formal written permission requests to **AICTE** (internship@aicte-india.org) and **SEPL/Internshala** (university.relations@internshala.com) using the prepared drafts; request authorised export/API or research agreement with explicit ML/DL/storage/modification scope. Treat as **NOT_VERIFIED until signed**.
3. **Supplementary (only where permitted):** collect internship listing fields via **employer/placement-cell submitted records** or **manual curation of sources whose terms explicitly permit the specific use** (per-source checklist, no prohibited scraping). Do not use Internshala/AICTE/NSDC/PMIS content before permission.
4. **Do not use:** scraped Internshala/AICTE/Kaggle/HF datasets lacking conclusive source permission/provenance.

**Decision rule:** keep P01–P07 `NOT_VERIFIED`, `collection_allowed=NO`; only a specific source/record may move to collection-eligible after signed permission/licence evidence is archived, register updated, and second-person review completed.

## 8) Artifacts produced
- This report: `data/phase2/governance/source_owner_permission_pathway_p04.md`
- Drafts (not sent): `data/phase2/governance/permission_request_drafts/P04_Internshala_SEPL_permission_request_draft.md`, `data/phase2/governance/permission_request_drafts/P04_AI CTE_permission_request_draft.md` (see folder)
- Evidence notes updated: `data/phase2/governance/evidence/P04/evidence_notes.md`
