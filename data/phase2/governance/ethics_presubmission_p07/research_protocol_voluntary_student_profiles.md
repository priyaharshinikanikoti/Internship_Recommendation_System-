# P07 Research Protocol — Voluntary Student Profile Contributions

**Status:** DRAFT for project-guide / institutional ethics committee review. **Not approved. Not for participant recruitment.**  
**Date prepared:** 2026-12-23

## 1. Study title
Design and Evaluation of a Machine Learning-Based Internship Recommendation System for Predictive Decision Support — Voluntary Student Profile Contribution Sub-study (P07).

## 2. Investigators / responsibility
| Role | Name / details |
|---|---|
| Principal Investigator / Student Researcher | [PI NAME — TBD] |
| Project Guide / Supervisor | [SUPERVISOR NAME — TBD] |
| Department / Institution | [DEPARTMENT / INSTITUTION — TBD] |
| Institutional ethics committee / IRB | [COMMITTEE NAME / CONTACT — TBD, do not invent] |
| Data custodian / accountable contact | [NAME/ROLE — TBD] |
| Grievance / DPDP contact (if designated) | [CONTACT — TBD per institution] |

## 3. Background and purpose
The project evaluates an internship recommendation approach for Indian internship decision support. Existing improved datasets are read-only and contain gaps for genuine student-profile features. This sub-study proposes to collect **voluntary, consented student profile data** to support research on profile-to-internship matching features. No internship portal scraping is involved in this sub-study.

## 4. Objectives
- Obtain consented student profile/resume features for research evaluation.
- Create a de-identified research dataset for feature engineering and non-production evaluation.
- Document data-protection, consent, withdrawal, and erasure controls before any collection.

## 5. Study design
- **Type:** Voluntary, minimal-risk, non-interventional data contribution study.
- **Population:** Students/eligible participants defined by institution-approved criteria (TBD). No collection from minors without guardian consent process.
- **Sample size:** Pilot [TBD, e.g., 30–50] for schema validation; expansion only after ethics approval and review (no performance target claimed).
- **Location/mode:** [Institution-approved mode — TBD; e.g., secure institutional form/interview].
- **Duration:** [TBD after approval]. Retention period: [TBD per institutional policy].

## 6. Eligibility
### Inclusion (draft)
- Participant is eligible per institutional policy and project scope.
- Participant can understand the participant information sheet/consent (or has approved support/translation).
- Participant provides voluntary informed consent (adult) or guardian consent + assent as applicable (minor).

### Exclusion (draft)
- Unable/unwilling to provide informed consent.
- Minor without verifiable parent/guardian consent.
- Institutional staff/students where participation would create coercion/conflict (to be assessed by ethics committee).

## 7. Recruitment and consent process
- No recruitment or distribution before written ethics/IRB approval.
- Recruitment materials (if used) will be reviewed/approved by ethics committee; no coercion, no grade/placement pressure.
- Participants receive Participant Information Sheet and Consent Form before any data collection.
- PI/researcher answers questions; participation is voluntary.
- Consent is recorded only on approved form/workflow. A copy/confirmation is provided to participant.
- For minors: verifiable parent/guardian consent required; participant assent obtained where required.

## 8. Data to be collected (minimum necessary)
| Category | Fields (draft) | PII? | Notes |
|---|---|---|---|
| Identifiers (separate) | name/contact/consent record ID | Yes | Stored in restricted consent/identity file; never in modelling dataset. |
| Education | degree, branch, graduation year, CGPA/value+scale, active backlogs (if known) | Potentially indirect | Keep minimum necessary. |
| Skills/evidence | skills, coursework/projects/certifications/internship evidence | No/indirect | Self-reported/evidenced. |
| Experience/projects | projects, prior internship experience, career objective | Possible indirect | De-identify free text. |
| Preferences | preferred locations, work mode, stipend expectation, duration, availability | No | Research use only. |
| Resume text (optional) | de-identified resume text | Risky if raw | Only after de-identification; optional. |
| Demographic (optional) | only if ethics-approved for fairness audit | Sensitive/indirect | Not used as model input; access restricted. |

**Not collected:** passwords, government IDs, financial account data, unrelated personal data, third-party student profiles scraped from platforms.

## 9. Data minimisation
- Collect only fields listed in approved protocol/data dictionary.
- Prefer structured values and optional fields over free-text PII.
- Resume text is optional and must be de-identified before research use.
- Demographic fields are optional, bias-audit only, excluded from model features.

## 10. Risks and mitigation
| Risk | Mitigation |
|---|---|
| Privacy/confidentiality breach | PII separation, pseudonymisation, access control, encryption, no public raw data. |
| Coercion/undue influence | Voluntary participation, no grade/placement effect, independent consent, withdrawal anytime. |
| Re-identification from text | De-identification SOP, remove names/contacts/addresses/identifiers, restrict access. |
| Minor participation | Age check; verifiable guardian consent; assent; exclude if not obtained. |
| Withdrawal handling failure | Logged workflow, deletion/ exclusion procedure, named custodian. |

## 11. Benefits and compensation
- Direct benefit to participants: none guaranteed (state clearly in final PIS/consent).
- Societal/academic benefit: improved understanding of recommendation-system data requirements.
- Compensation: [TBD — none unless institution-approved; do not invent].

## 12. Withdrawal, erasure, and retention
- Participant may withdraw at any time without penalty by contacting [TBD contact].
- On verified withdrawal request: stop new processing; remove/exclude profile from active research datasets; delete identifiable records where feasible; log action.
- Data already in anonymised aggregates/publications may not be fully retractable (explain in PIS/consent).
- Retention: [TBD per institutional policy] then secure deletion/approved archival.

## 13. Data protection and security
See `data_protection_and_handling_sop.md`. Summary: pseudonymous IDs; separate PII vault; de-identification; least-privilege access; encryption at rest/in transit where available; audit log; approved institutional storage; secure deletion.

## 14. Publication and dissemination
- Only aggregate/anonymised results reported.
- No identifiable profiles/resume text published.
- Raw data not publicly posted.

## 15. Ethics/approval status
- **No ethics/IRB approval obtained.** No approval ID/date claimed.
- This protocol is a pre-submission draft for project guide and authorised institutional ethics committee review.
- P07 remains `NOT_VERIFIED` and `collection_allowed=NO` until approvals and consent controls are complete.
