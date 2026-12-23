# P07 Template Review and Gap Analysis

**Reviewed:** 2026-12-23  
**Reviewed artifacts:**
- `data/phase2/governance/student_consent_form_template.md` (TEMPLATE ONLY)
- `data/phase2/governance/ethics_review_checklist.md` (TEMPLATE ONLY)
- `data/phase2/governance/evidence/P07/evidence_notes.md`
- `data/phase2/governance/permission_register.csv` (P07 row)

## 1) Review summary
The existing templates establish the correct baseline intent (voluntary participation, no grading/placement use, PII separation, pseudonymous ID, withdrawal, aggregate reporting, ethics gate). However, they are **not submission-ready** because institutional, legal, operational, and DPDP-specific details are placeholders or missing. No distribution/collection is permitted.

## 2) Incomplete placeholders / missing information (consent form)

| Location | Placeholder / gap | Information required before submission |
|---|---|---|
| Header/status | "TEMPLATE ONLY" remains | Final approved version number/date; approving committee name/reference after approval (do not invent). |
| Institution / Department | `[PLACEHOLDER — real institution and department]` | Legal institution name, department/school, campus. |
| Researcher / Contact | `[PLACEHOLDER — real name and institutional contact]` | PI name, role, official institutional email/phone/address. |
| Student/contact for withdrawal | `[PLACEHOLDER — institutional contact]` | Named contact person/office, email, phone, office hours, physical address for withdrawal requests. |
| Ethics approval reference | `[PLACEHOLDER — assigned after ethics/IRB approval]` | Leave blank/TBD until issued; add only after real approval. |
| Supervisor/guide | Missing | Project guide/supervisor name and contact. |
| Data fiduciary/controller role | Missing | Institution/PI role under DPDP; accountable contact/DPO/grievance contact if applicable. |
| Study procedures | Partially missing | What participant will do, estimated time, where/how data submitted, pilot/study dates (after approval). |
| Eligibility criteria | Missing | Inclusion/exclusion criteria; age confirmation (adult/minor); Indian student context. |
| Risks/benefits | Missing | Minimal-risk statement, possible discomfort (time/privacy), no direct benefit/compensation statement as applicable. |
| Compensation | Missing | State "no compensation" or specify approved compensation (do not invent). |
| Data categories detail | Partial | Explicit list of PII vs research data; optional demographic/bias-audit fields and legal basis/purpose. |
| Storage/retention | `[PLACEHOLDER — per institutional policy]` | Exact retention period, archival/deletion schedule, backup handling, location (institution-controlled). |
| Withdrawal/erasure scope | Partial | How to withdraw, identity verification for request, cutoff for anonymised/aggregated outputs, deletion timeline. |
| Sharing/publication | Partial | Who will access raw data; whether anonymised data shared; thesis/publication form; no public raw data. |
| Minor/guardian consent | Missing | Age threshold check; verifiable parent/guardian consent process for children/minors; assent where institution requires. |
| Signature blocks | `[PLACEHOLDER]` / `[YYYY-MM-DD]` | Separate adult participant signature; minor assent + parent/guardian signature; researcher signature; date/time; copy provided acknowledgment. |
| Language/accessibility | Missing | Local-language version/translation plan if needed; readability review. |

## 3) Incomplete placeholders / missing information (ethics checklist)

| Location | Placeholder / gap | Information required before submission |
|---|---|---|
| Prerequisites (1) | `[PLACEHOLDER]` details filled by real authors | Complete IRB/IEC application, project synopsis/protocol, PI/supervisor CVs as required by institution. |
| Data-sharing agreement | Mentioned generally | Confirm N/A for P07-only voluntary collection; if placement cell/institution records used, attach agreement draft/reference. |
| De-identification procedure | "procedure defined" but not attached | Attach concrete SOP (see `data_protection_and_handling_sop.md`). |
| Encryption/access-control plan | Not specified | Name approved storage system, encryption standard/practice per institution policy, access roles, backup policy. |
| Withdrawal handling | Not operationalised | Add request channel, log, identity verification, deletion workflow, timeline. |
| Legal source compliance section (3) | Focused on source permission register | For P07 add DPDP notice/consent, minor-guardian rule, research-exemption decision record, and confirm no scraping of student profiles. |
| Human annotation ethics (4) | Generic | Mark N/A if no annotation in this P07 pre-submission; or include annotator protocol if later used. |
| Split freeze/reporting (5) | Model-evaluation items mixed in | Separate ethics submission scope (data collection) from later model-evaluation gates. |
| Sign-off record (6) | All `[PLACEHOLDER]` | Leave empty until real review; do not pre-fill signatures/dates. Add institutional committee name/contact fields as TBD. |
| Missing attachments | Not listed | PIS, protocol, consent/assent/guardian forms, recruitment script, data dictionary, risk assessment, DPDP notice, retention/deletion SOP, breach response. |

## 4) Required corrections before institutional review
1. Replace all `[PLACEHOLDER]` fields with real institutional details or mark "TBD - to be completed by PI/institution" (never invented).
2. Add PI/supervisor/institutional contacts, grievance/DPO contact (if designated), and withdrawal contact.
3. Add explicit adult/minor eligibility and guardian consent/assent workflow.
4. Add study procedure, duration, risks/benefits, compensation (or none), and voluntary nature.
5. Attach data dictionary/field list aligned to `data/audit/phase2_plan/dataset_schema.md` (student/profile fields only).
6. Add DPDP-aligned notice/consent elements (purpose, categories, rights, withdrawal, erasure, safeguards).
7. Add operational SOP for de-identification, access control, encryption, retention, deletion, incident response.
8. Add recruitment material (draft) with no coercion and no distribution before approval.
9. Remove/segregate model-evaluation items from ethics-collection submission where confusing.
10. Obtain project-guide review, then institutional ethics/IRB review; record real approval reference only after issuance.

## 5) Status
- Gaps identified: **submission-blocking** until completed by authorised project/institution personnel.
- P07 remains **NOT_VERIFIED**, `collection_allowed=NO`.
