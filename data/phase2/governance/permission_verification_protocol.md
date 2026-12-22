# Permission Verification Protocol — Phase 2

Status: **ACTIVE GATE. No data collection, scraping, crawling, API call or bulk download is permitted until this protocol is completed and signed off for the specific source.**

## 1. Principle

Legal and ethical permission is verified **before** any new real-world data is collected. A blank or uncertain permission record means **NO**. No source URL, licence claim, permission reference or verification date may be guessed or invented.

## 2. Verification steps (per candidate source)

1. **Identify the exact source** and the specific fields needed (`description_text`, `required_skills`, eligibility, `duration_months`, `application_deadline`, or genuine student profile fields).
2. **Locate authoritative terms** — official Terms of Service, robots.txt, API terms, dataset card licence, or written permission from the data controller. Record the exact URL of those terms **only after opening and reading it**.
3. **Determine the legal route** — one of:
   - official API / partner / written permission from the platform or employer,
   - open-data or creative-commons licence with attribution and permitted-use scope,
   - institutional data-sharing agreement plus participant informed consent and ethics/IRB approval.
4. **Check scope restrictions**: automated access allowed? commercial/non-commercial? redistribution allowed? Indian scope? personal data of third parties?
5. **Record evidence** in `permission_register.csv`:
   - `terms_or_licence_url` (verified URL),
   - `permission_reference` (ticket ID, agreement ID, or written permission document ID),
   - `licence` (exact licence name),
   - `verification_status = VERIFIED`,
   - `verified_on` (actual date), `verified_by` (actual reviewer),
   - `allowed_fields` (explicit field allow-list),
   - `automated_access_allowed = YES/NO`, `collection_allowed = YES`,
   - `blocking_reason` cleared only after sign-off.
6. **Archive the evidence** (PDF/screenshot of terms or signed permission) under `data/phase2/governance/evidence/<source_id>/` with the same `permission_reference` and `verified_on`.
7. **Second-person review:** a supervisor or institutional reviewer confirms the archived evidence before `collection_allowed` becomes `YES`.

## 3. Hard red lines

- **No scraping or crawling** of any site whose Terms of Service or robots.txt disallow automated access, or where permission is unverified.
- **No invented URLs, company names, stipends, skills, eligibility, durations, deadlines, student profiles or labels.**
- **No use of formula-generated `match_score`, `recommended` or `matched_score` as ground truth.**
- **No personal data** (names, emails, phones, addresses) in modelling tables; PII stays in a separate restricted file keyed by pseudonymised `student_id`.
- **No mixing** of genuine Indian Phase 2 data with US external benchmark files or synthetic/example.com records.
- **No collection of student data** without an approved `student_consent_form_template.md` and ethics/IRB sign-off.

## 4. If permission is unclear or refused

Set `verification_status = NOT_VERIFIED` or `DENIED`, keep `collection_allowed = NO`, and exclude the source entirely. Record the reason in `blocking_reason`. Continue only with sources that have explicit documented permission.

## 5. Field-level provenance obligation

For every collected internship field, record its exact source in `internship_field_provenance.csv` (`internship_id`, `field_name`, `source_name`, `permission_reference`, `collection_date`, `verification_method`). Unknown fields stay NaN — never inferred from title keywords or company prestige.

## 6. Current status

As of 2026-12-22, authoritative policy evidence for all 7 candidate sources has been located, read and documented in `source_permission_verification_report.md`, `policy_evidence.csv` and `evidence/<source_id>/evidence_notes.md`. However, **0 / 7 sources** have a signed permission or verified dataset licence with second-person review; all 7 rows remain `NOT_VERIFIED` with `collection_allowed = NO`, and the US external benchmark row is `EXCLUDED_FROM_NEW_COLLECTION`. **Zero new records have been collected.**
