# Ethics / Institutional Review Board (IRB) Submission Checklist — Phase 2

Status: **TEMPLATE ONLY — not yet submitted or approved. No student or annotation data may be collected until every required item is signed off.**

## 1. Submission prerequisites
- [ ] Completed institutional ethics/IRB application form with `[PLACEHOLDER]` details filled by real authors.
- [ ] Approved `student_consent_form_template.md` (plain language, voluntary, withdrawal route).
- [ ] Data-sharing agreement with any institutional partner (placement cell, college, employer) — `permission_reference` recorded.
- [ ] Supervisor / faculty sign-off on the protocol and permission register.

## 2. Data minimisation and privacy
- [ ] Only fields listed in `data/audit/phase2_plan/dataset_schema.md` are collected.
- [ ] Pseudonymous `student_id` assigned at collection; PII stored in a separate access-controlled file, never joined into modelling tables.
- [ ] Resume text de-identification procedure defined (names, emails, phone numbers, addresses, institution-identifying details removed).
- [ ] Optional demographic fields explicitly marked bias-audit-only and excluded from feature allow-lists.
- [ ] Encryption / access-control plan for storage; retention and deletion schedule specified.
- [ ] Withdrawal handling: procedure to remove a student's profile, derived pairs and annotations from active datasets.

## 3. Legal source compliance
- [ ] Every source row in `permission_register.csv` has verified `terms_or_licence_url`, `permission_reference`, `licence`, `verified_on`, `verified_by`, and explicit `allowed_fields`.
- [ ] Archived evidence under `governance/evidence/<source_id>/` reviewed by a second person.
- [ ] `collection_allowed = YES` only for verified sources; all others remain `NO`.
- [ ] Automated access confirmed permitted where applicable (otherwise manual, permission-limited collection only).
- [ ] No scraping, no invented URLs, no fabricated internship details or labels.

## 4. Human annotation ethics
- [ ] Annotator confidentiality agreement and fair compensation / workload plan (estimated ~2 min per pair; cap daily hours).
- [ ] Annotators blinded to heuristic scores and to each other's ratings.
- [ ] Disagreement adjudication and annotator well-being / escalation procedure documented.
- [ ] Annotator access limited to de-identified profiles and permitted internship text.

## 5. Research integrity gates
- [ ] No formula-generated score (`match_score`, `recommended`, `matched_score`) used as ground truth.
- [ ] Unknown values preserved as unknown; missing ≠ ineligible.
- [ ] Split freeze procedure documented (student-disjoint Track A, internship-held-out Track B; seed 42).
- [ ] Indian Phase 2 data kept strictly separate from US external benchmark files.
- [ ] Reporting plan states limitations honestly and makes no accuracy claim on real internships until genuine labels exist.

## 6. Sign-off record (fill only after real approval)

| Role | Name | Signature | Date | Approval reference |
|---|---|---|---|---|
| Supervisor / PI | `[PLACEHOLDER]` | `[PLACEHOLDER]` | `[YYYY-MM-DD]` | `[PLACEHOLDER]` |
| Ethics / IRB reviewer | `[PLACEHOLDER]` | `[PLACEHOLDER]` | `[YYYY-MM-DD]` | `[PLACEHOLDER]` |
| Data protection / institutional reviewer | `[PLACEHOLDER]` | `[PLACEHOLDER]` | `[YYYY-MM-DD]` | `[PLACEHOLDER]` |
