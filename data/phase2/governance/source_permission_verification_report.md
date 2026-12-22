# Source-by-Source Permission Verification Report — Phase 2

**Project:** Design and Evaluation of a Machine Learning-Based Internship Recommendation System for Predictive Decision Support
**Verification date:** 2026-12-22
**Scope:** Candidate sources P01–P07 for Phase 2 real Indian internship data enrichment and genuine student profile collection; P08 documented for exclusion.
**Machine-readable companion files:** `permission_register.csv` (8 rows × 30 columns) and `policy_evidence.csv` (19 official URL evidence rows).
**Archived per-source notes:** `evidence/P01/evidence_notes.md` … `evidence/P07/evidence_notes.md`.

## Overall verdict

| Item | Result |
|---|---|
| Authoritative policies located and read | 7 / 7 candidate sources (P01–P07) |
| Sources with verified, documented, second-person-reviewed permission to collect | **0 / 7** |
| `collection_allowed = YES` | **0 / 7** |
| Final gate status | **CLOSED — zero new records collected, scraped, downloaded or annotated** |
| Explicitly prohibited without written agreement | P01 (Internshala), P02 (MCA/PMIS), P03 portal routes (AICTE/NSDC) |
| Conditional routes requiring specific dataset/agreement/consent verification | P03 GODL route, P04 licensed datasets, P05 employer permission, P06 institutional agreement, P07 participant consent + ethics approval |
| Excluded from new collection | P08 (existing US external benchmark files) |

**Important distinction:** Reading an official Terms of Service, robots.txt, statute or open-data licence establishes *what is allowed or prohibited*. It does **not** itself constitute permission to collect data. Under `permission_verification_protocol.md`, `collection_allowed=YES` requires an exact terms/licence or written permission read and archived under `evidence/<source_id>/`, plus second-person review with real `terms_or_licence_url`, `permission_reference`, `licence`, `verified_on`, `verified_by` and an explicit `allowed_fields` allow-list. None of P01–P07 meets this bar; therefore every row remains `NOT_VERIFIED` with `collection_allowed=NO`, blank `permission_reference`/`licence`/`verified_on`/`verified_by`, and `allowed_fields=NONE`.

**Evidence retrieval caveat:** "Direct fetch" means the official URL was opened and read on 2026-12-22 (HTTP 200). "Official indexed text" means the exact official-domain clause text was retrieved through authoritative search indexing because the site returned HTTP 403 to automated GET or rendered its legal text client-side (MCA PDF, NSDC pages, Kaggle Terms/Disclaimer). Official MeitY gazette PDFs (GODL Gazette, DPDP Act 2023, DPDP Rules 2025) were downloaded directly and their text extracted. No clause in this report was inferred or invented; short verbatim excerpts are archived in `evidence/<source_id>/evidence_notes.md` and `policy_evidence.csv`.

---

## P01 — Internshala (existing 6,585 listing links)

- **Official policy / terms URL:** `https://internshala.com/terms/` (primary); `https://internshala.com/robots.txt`; `https://internshala.com/privacy/`
- **Evidence and restrictions:** Official Terms of Scholiverse Educare Private Limited (SEPL), directly fetched (HTTP 200), include a section titled *"Prohibition on Use of Website Data for AI and Machine Learning Model Training"*: manual or automated extraction, scraping, crawling, data mining, reproduction, redistribution or copying for developing, training, fine-tuning, validating or enhancing ML/AI models is expressly prohibited **without prior written consent from SEPL and a separate formal agreement explicitly permitting such use**; archiving, caching and compiling into datasets is also prohibited. `robots.txt` (`User-Agent: *`) disallows `/*,*`, `/*?*`, `/api/`, `/internship/details/`, `/internship/search/`, `/job/details/`, `/job/search/`; AI crawler user agents (e.g. `GPTBot`) have `Disallow: /`. Privacy Policy is incorporated by reference into the Terms.
- **Research-use status:** **PROHIBITED** without prior written consent + separate formal agreement with SEPL.
- **Automated-access status:** **PROHIBITED** by both Terms and robots.txt.
- **Storage / modification status:** **PROHIBITED** — no copying, retransmitting, archiving, caching or compiling into datasets without the written agreement.
- **ML/DL usage status:** **EXPLICITLY PROHIBITED** without the SEPL written consent and formal agreement.
- **Written permission requirements:** Prior written consent from SEPL and a separate formal agreement explicitly permitting the fields, storage, enrichment and ML/DL use; archive the signed document with `permission_reference` and `verified_on`.
- **Institutional approval requirements:** Not specified in SEPL Terms; institutional research/ethics review still required before any use.
- **Final verification status:** **NOT_VERIFIED; `collection_allowed=NO`; `automated_access_allowed=NO`.** No SEPL permission exists.
- **Remaining uncertainties:** Whether SEPL would grant a written research agreement and its scope, fields, duration, storage and redistribution terms; the provenance/authorisation of the existing 6,585 raw listing links in `data/raw/internshala_real_listings.csv` is not established by these terms. Enrichment of the five missing field groups (`description_text`, `required_skills`, eligibility, `duration_months`, `application_deadline`) remains blocked.

## P02 — PM Internship Scheme (PMIS) / MCA government internship portals

- **Official policy / terms URL:** `https://app.ncog.gov.in/pmis_privacy_policy/` (primary, direct fetch HTTP 200); `https://www.mca.gov.in/content/dam/mca/documents/Website_Policies.pdf` (official indexed text; direct automated GET returned HTTP 403); `https://pminternship.mca.gov.in/login/`
- **Evidence and restrictions:** MCA Website Policies reserve all rights: content *"may not be, for whatsoever purpose, reproduced, stored, copied or archived"* without **prior express written consent of MCA**; searchable databases are *"not intended to be a source for bulk downloads"*, and high-volume manual or automated access may be denied. PMIS Data Privacy & Protection Policy imposes purpose limitation (*"Data is used only for the specific purpose for which it was collected"*), need-to-know access, and no third-party disclosure except with explicit user consent, law, audit/fraud prevention, or statutory bodies/regulators.
- **Research-use status:** **NOT PERMITTED** without prior express written consent of MCA; candidate personal data is limited to authorised scheme purposes.
- **Automated-access status:** **NOT PERMITTED** — bulk downloads disallowed, no open research API policy located.
- **Storage / modification status:** **PROHIBITED** without express written consent; only authorised MCA personnel may modify portal content.
- **ML/DL usage status:** **NOT EXPLICITLY ADDRESSED / NOT GRANTED** — blocked by copyright and purpose-limitation rules unless an express written consent or data-sharing agreement explicitly covers ML/DL.
- **Written permission requirements:** Prior express written consent from MCA; for candidate data, explicit consent / authorised scheme-purpose data-sharing approval.
- **Institutional approval requirements:** Formal institutional/government data-sharing agreement plus ethics/IRB review if any candidate personal data is involved.
- **Final verification status:** **NOT_VERIFIED; `collection_allowed=NO`; `automated_access_allowed=NO`.** No MCA consent exists.
- **Remaining uncertainties:** Whether PMIS publishes any GODL/open-licensed non-personal internship dataset (none identified); exact programmatic-access and research-reuse terms; whether MCA would issue written consent.

## P03 — AICTE / UGC / NSDC / State skill-development portals; data.gov.in GODL route

- **Official policy / terms URL:** `https://internship.aicte-india.org/terms-and-conditions` (primary, direct fetch HTTP 200, updated 15 September 2026); `https://internship.aicte-india.org/privacy-policy`; `https://nsdcindia.org/terms-of-use`; `https://www.nsdcjobx.com/termsandconditions`; `https://www.data.gov.in/Godl`; `https://www.meity.gov.in/static/uploads/2024/02/Gazette-Notification_OpenDataLicense_13.02.2017.pdf` (direct official PDF text extracted)
- **Evidence and restrictions:** AICTE National Internship Portal Terms restrict applicant data to selecting and managing interns, prohibit sharing or other use, explicitly prohibit attempting *"to collect other users' data by automated means"*, and reserve portal content/IP to AICTE or its licensors (contact `internship@aicte-india.org`). NSDC Terms of Use state all website material is sole NSDC property and bar copying, reproduction, modification, transmission or distribution without express prior written consent; NSDC JobX bars replicating, downloading, publishing, altering or distributing materials unless expressly authorised. In contrast, the Government Open Data License – India (GODL, Gazette 13.02.2017) grants a worldwide, royalty-free, non-exclusive licence to use, adapt, publish and create derivative works (products and services) for lawful commercial and non-commercial purposes **only for data actually licensed under GODL**, with attribution, and **exempts Personal Information**, data providers are not authorised to license, third-party IP, official symbols, identity documents and RTI section 8 exempt data. GODL is a data licence, not an automated-access permission for portals.
- **Research-use status:** **PORTALS: NOT PERMITTED** without written permission. **GODL route: CONDITIONAL** — permitted for non-personal, non-sensitive datasets individually verified as GODL-licensed, with attribution.
- **Automated-access status:** **PORTALS: NOT PERMITTED** (AICTE section 6; NSDC authorisation requirement). **GODL route: UNVERIFIED** — robots/API terms for any specific dataset not checked.
- **Storage / modification status:** **PORTALS: PROHIBITED** without prior written consent. **GODL route:** copying, adaptation and derivative works permitted for licensed datasets subject to exemptions and attribution.
- **ML/DL usage status:** **PORTALS: NOT PERMITTED** without written authorisation. **GODL route:** derivative works (including products/services) permit ML/DL on verified GODL datasets only, excluding personal information, sensitive/non-shareable data and third-party IP.
- **Written permission requirements:** Written permission from AICTE and/or NSDC for portal content; for the GODL route, no written licence is needed **only if** a specific dataset is verified as GODL-licensed and attribution is published.
- **Institutional approval requirements:** Not specified by GODL; institutional/ethics review required if any learner or applicant personal data is involved.
- **Final verification status:** **NOT_VERIFIED; `collection_allowed=NO`; `automated_access_allowed=NO`.** GODL framework verified as a possible route only; no specific Indian internship dataset approved.
- **Remaining uncertainties:** No specific GODL-licensed Indian internship dataset containing descriptions/skills/eligibility has been identified; state skill-development portals' terms not individually checked; AICTE/NSDC written permission not sought.

## P04 — Licensed academic or public datasets (Kaggle / Hugging Face / university repositories)

- **Official policy / terms URL:** `https://www.kaggle.com/terms/` (primary, official indexed text; effective 22 June 2025; direct GET HTTP 200 returns client-rendered shell); `https://www.kaggle.com/page/license-disclaimer`; `https://www.kaggle.com/docs/datasets`; `https://huggingface.co/terms-of-service` (direct fetch HTTP 200, effective 15 September 2022); `https://huggingface.co/docs/hub/repositories-licenses`; `https://huggingface.co/docs/hub/datasets-cards`
- **Evidence and restrictions:** Kaggle Terms prohibit *"Crawls," "scrapes," or "spiders" any page, data, or portion of or relating to the Services or Content (through use of manual or automated means)* and *"Copies or stores any significant portion of the Content"*, noting that download functionality does not waive these restrictions; use is limited to internal, personal, non-commercial use. Kaggle's License Disclaimer states compliance with each dataset's own licence is the user's sole responsibility. Hugging Face Terms state downloaded Content remains subject to the ToS and accompanying licence/reasonable and customary open licences. Dataset licences vary (CC0, CC BY, CC BY-NC, CC BY-ND, GPL, ODC, "Other", missing/gated) and must be read per repository.
- **Research-use status:** **CONDITIONAL** on the individual dataset's declared licence (e.g. CC BY / CC BY-NC permit research with attribution / non-commercial limits; CC BY-ND, "Other" or gated licences may restrict). Platform terms alone do not grant reuse rights.
- **Automated-access status:** **KAGGLE: PROHIBITED** (manual or automated crawling/scraping/spidering); only normal download functionality subject to licence. **HUGGING FACE:** governed by ToS plus repository licence; no general scraping permission verified.
- **Storage / modification status:** **CONDITIONAL** on the individual dataset licence; Kaggle ToS also bars copying/storing a significant portion of platform Content.
- **ML/DL usage status:** **CONDITIONAL** — permitted only where the specific dataset licence allows model training and derivative works; must additionally verify genuine Indian internship provenance and exclude formula-generated or third-party-infringing listings.
- **Written permission requirements:** Not required for openly licensed datasets whose terms are satisfied; required where the licence is "Other", missing, gated, or underlying source content retains third-party rights.
- **Institutional approval requirements:** Not mandated by platform terms; institutional ethics review required if any personal or student data is included.
- **Final verification status:** **NOT_VERIFIED; `collection_allowed=NO`; `automated_access_allowed=NO`.** Only platform policy frameworks were verified; no specific dataset licence is approved.
- **Remaining uncertainties:** No candidate dataset has been selected or licence-verified; genuine Indian internship coverage, verifiable source links, and absence of formula-generated or scraped-in-violation content are unchecked.

## P05 — Company career pages and ATS boards permitting structured reuse

- **Official policy / terms URL:** `https://www.greenhouse.com/master-subscription-agreement` (primary, direct fetch HTTP 200, updated 1 February 2026); `https://docs.greenhouse.io/job-board` (direct fetch HTTP 200); `https://www.greenhouse.com/legal`
- **Evidence and restrictions:** Greenhouse is an **illustrative ATS** only, not a blanket source or permission grant. Its Job Board API returns JSON with job titles, locations and full descriptions (`?content=true`) for customers to build their own careers pages, with rate limits. Its Master Subscription Agreement defines Customer Data (including job descriptions) and *"Internal Use"* as use *"for recruiting and hiring purposes, solely for the benefit of Customer and/or Customer Affiliates"*, and prohibits making the Services available to third parties or distributing/publishing for their benefit; API usage is subject to limits and fair use.
- **Research-use status:** **NOT GRANTED** by ATS platform terms alone — third-party research reuse requires permission from each employer (owner of the job descriptions).
- **Automated-access status:** **NOT GRANTED to third-party researchers** — API is for customers' own career sites; no open research API policy found.
- **Storage / modification status:** **NOT GRANTED** — no third-party right to copy, store, publish or create derivative works of Customer Data.
- **ML/DL usage status:** **NOT GRANTED** — requires a per-employer licence explicitly covering dataset creation and ML/DL use.
- **Written permission requirements:** Written permission/data-use licence from each individual employer (data controller) plus compliance with the ATS provider's terms.
- **Institutional approval requirements:** Not specified by ATS terms; institutional approval/ethics review needed if linked to student data or institutional research.
- **Final verification status:** **NOT_VERIFIED; `collection_allowed=UNKNOWN` (treated as NO); `automated_access_allowed=UNKNOWN` (treated as NO).** No employer permission or ATS research licence exists.
- **Remaining uncertainties:** Each employer's own terms, copyright ownership and robots.txt; Indian internship availability on any given ATS board; whether any employer will grant a research licence covering storage and ML/DL. Technical API availability is not permission.

## P06 — University placement cells / institutional internship records

- **Official policy / terms URL:** `https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023-1.pdf` (primary, direct official PDF text extracted); `https://www.meity.gov.in/static/uploads/2025/02/f8a8e97a91091543fe19139cac7514a1.pdf`; `https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa`
- **Evidence and restrictions:** DPDP Act 2023 section 4 permits processing only with consent or specified legitimate uses; section 6(1) requires consent that is *"free, specific, informed, unconditional and unambiguous with a clear affirmative action"*, with withdrawal rights and erasure on withdrawal (sections 6(4), 8(7)); section 8(4)–(5) requires accuracy and reasonable security safeguards; section 9 requires verifiable parent/guardian consent for children/persons with disability who have a lawful guardian; section 17(2)(b) and DPDP Rules 2025 Rule 15 & Second Schedule exempt research/archiving/statistical processing **only if** personal data is not used to take a decision specific to a Data Principal and prescribed standards (lawful processing, data minimisation, accuracy, retention, security safeguards, accountability) are met. Institutional records are not open data.
- **Research-use status:** **CONDITIONAL** on valid consent or a compliant research exemption plus an institutional data-sharing agreement; no agreement exists.
- **Automated-access status:** **UNKNOWN / NOT GRANTED** — no institutional API or automated-access terms verified; access must be defined in the institutional agreement.
- **Storage / modification status:** **CONDITIONAL** — notice (section 5), purpose limitation, consent withdrawal/erasure, security safeguards; institutional agreement defines storage, de-identification and retention. PII must be separated from modelling tables.
- **ML/DL usage status:** **CONDITIONAL** — requires consent covering ML/DL purpose or a compliant research exemption; no identifiable student data in model datasets.
- **Written permission requirements:** Institutional data-sharing agreement from each college/placement cell + valid participant consent (and guardian consent where applicable) + ethics/IRB approval.
- **Institutional approval requirements:** **REQUIRED** — Institutional Review Board / ethics committee approval and authorised institutional data-controller sign-off.
- **Final verification status:** **NOT_VERIFIED; `collection_allowed=NO`; `automated_access_allowed=UNKNOWN` (treated as NO).** No institutional agreement, ethics approval or consent exists.
- **Remaining uncertainties:** Which institution would serve as data controller/fiduciary; whether recommendation output is a decision specific to a Data Principal (affecting the research exemption); exact institution-specific policies, retention rules and consent workflow.

## P07 — Voluntary student profile contributions

- **Official policy / terms URL:** `https://www.meity.gov.in/static/uploads/2025/02/f8a8e97a91091543fe19139cac7514a1.pdf` (primary, direct official PDF text extracted); `https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023-1.pdf`; `https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa`
- **Evidence and restrictions:** Same DPDP Act 2023 (sections 4–6, 8, 9, 17(2)(b)) and DPDP Rules 2025 (Rule 3 notice; Rule 15 and Second Schedule standards) apply. Consent must be free, specific, informed, unconditional and unambiguous with clear affirmative action, easily withdrawable, with erasure on withdrawal and reasonable security safeguards; guardian consent is required for participants who are children. The research exemption is unavailable where processing takes a decision specific to a Data Principal. `student_consent_form_template.md` and `ethics_review_checklist.md` remain **unapproved templates** containing `[PLACEHOLDER]` fields.
- **Research-use status:** **CONDITIONAL** on approved consent text, participant consent and ethics/IRB sign-off (or a fully compliant research exemption); zero participants have consented.
- **Automated-access status:** **N/A** for voluntary form submission; scraping student profiles from other platforms is **NOT PERMITTED** (no permission verified).
- **Storage / modification status:** **CONDITIONAL** — purpose limitation, data minimisation, notice, easy withdrawal, erasure, security safeguards, guardian consent for minors; de-identify resume text and separate PII.
- **ML/DL usage status:** **CONDITIONAL** — must be explicitly within the approved consent purpose and ethics protocol; never publish identifiable student profiles.
- **Written permission requirements:** Informed consent from every participant (plus verifiable parent/guardian consent for minors) and signed institutional ethics/IRB approval.
- **Institutional approval requirements:** **REQUIRED** before distributing `student_consent_form_template.md` or collecting any profile.
- **Final verification status:** **NOT_VERIFIED; `collection_allowed=NO`; `automated_access_allowed=UNKNOWN` (treated as NO).** Zero participants consented.
- **Remaining uncertainties:** Final institutional approval of consent text; age distribution of participants; whether recommendation outputs count as decisions affecting a Data Principal; retention period and DPO/contact details.

## P08 — Existing US external benchmark datasets (excluded, for completeness)

- **Status:** `EXCLUDED_FROM_NEW_COLLECTION`, `collection_allowed=NO`. Not a new collection route; existing files in `data/improved/us_external/` remain read-only and strictly separate from Indian Phase 2 data, used only as an external semantic-similarity benchmark. Must not be expanded or concatenated with Indian Phase 2 records. Provenance of pre-existing benchmark files is documented in `data/improved/README_manifest.csv`.

## Gate decision and next permissible step

The authoritative review **confirms and strengthens** the closed gate: 0 sources are approved for collection. No Internshala enrichment, government-portal scraping, dataset download, ATS API call, institutional record transfer, student profile collection, human relevance annotation, or model training has occurred.

Before any future `collection_allowed=YES`, the team must obtain and archive a source-specific written permission or exact dataset licence under `evidence/<source_id>/`, complete second-person review, populate `permission_reference`, `licence`, `verified_on`, `verified_by`, `allowed_fields` and `blocking_reason` in `permission_register.csv`, and receive explicit user approval for the next phase.
