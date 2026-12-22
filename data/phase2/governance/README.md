# Phase 2 Governance — Permission and Ethics Gate

**Current status: NO DATA COLLECTED. 0 / 7 SOURCES APPROVED. GATE CLOSED.**

On user approval (2026-12-22), Phase 2 implementation was scoped to **permission verification first**. Authoritative policy evidence for P01–P07 has been located, read and documented, but **no permission to collect has been granted or second-person reviewed**. No new internship records, student profiles, pairs or annotations have been collected or generated.

## Contents
- `source_permission_verification_report.md` — source-by-source verification report (P01–P07 plus P08 exclusion) with official URLs, evidence, restrictions and final statuses.
- `permission_register.csv` — authoritative "do not collect" register: 7 candidate sources (`NOT_VERIFIED`, `collection_allowed=NO`) + 1 excluded US benchmark row; 30 columns including policy findings and restrictions.
- `policy_evidence.csv` — 19 official URL evidence rows with clauses, permission effect and retrieval method.
- `permission_verification_protocol.md` — step-by-step legal verification, evidence archiving, red lines.
- `student_consent_form_template.md` — unapproved template for consented genuine student profiles.
- `ethics_review_checklist.md` — IRB/ethics submission and sign-off checklist.
- `evidence/P01/…evidence/P07/evidence_notes.md` — archived per-source official policy notes (restrictions only; NOT permission grants). Written permission documents are still required under `evidence/<source_id>/`.

## Gate rule
`collection_allowed` may be changed to `YES` for a source **only after** its exact terms/licence or written permission has been read, archived, and second-person reviewed, with real `terms_or_licence_url`, `permission_reference`, `licence`, `verified_on`, `verified_by` recorded. Until then, `permission_register.csv` remains the authoritative "do not collect" list.

Plan documents for review remain in `data/audit/phase2_plan/` (`phase2_plan.md`, `annotation_guidelines.md`, `dataset_schema.md`).
