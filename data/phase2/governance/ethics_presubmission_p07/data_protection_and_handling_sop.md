# P07 Data Protection and Handling SOP (Draft)

**Status:** Draft for institutional review. Not approved. No data collection permitted.  
**Applies to:** Voluntary student profile contributions (P07) only.

## 1. Principles
- Lawful, purpose-limited, minimal processing.
- Voluntary informed consent; no coercion.
- Data minimisation and pseudonymisation.
- Confidentiality, integrity, availability.
- Withdrawal/erasure support.
- No public disclosure of identifiable data.

## 2. Roles (TBD by institution)
| Role | Responsibility |
|---|---|
| PI / Researcher [TBD] | Collects only approved data after approval; follows SOP. |
| Supervisor/Guide [TBD] | Oversight and approvals. |
| Data custodian [TBD] | Access control, storage, backup, deletion logs. |
| Ethics/IRB committee [TBD] | Review/approval/oversight (no approval claimed). |
| Institutional IT/admin [TBD] | Approved storage/encryption/account controls. |

## 3. Informed consent procedure
1. Confirm ethics/IRB approval is obtained and documented (do not proceed otherwise).
2. Provide approved PIS and consent form before any data request.
3. Explain purpose, voluntary nature, fields collected, risks/safeguards, withdrawal/erasure, retention, contacts.
4. Allow questions and time to decide.
5. Obtain written/digitally approved consent (adult) or guardian consent + minor assent as required.
6. Record consent reference ID/date/version; provide copy/confirmation.
7. Reject participation if consent is incomplete/ambiguous.

## 4. Minor / guardian consent requirements
- Determine participant age category before collection.
- If participant is a child/minor under applicable law/institutional policy (DPDP context: verifiable guardian consent required for children), obtain **verifiable parent/legal guardian consent** before any collection.
- Obtain participant assent where required by institution/ethics committee.
- Use age-appropriate language; do not collect if guardian consent/assent is missing.
- Store guardian-consent records in restricted identity/consent file.

## 5. Withdrawal procedure
1. Participant/guardian contacts [TBD withdrawal contact] with consent reference.
2. Verify identity using consent record (least data necessary).
3. Log request date, requester, verification, action taken.
4. Stop new processing immediately.
5. Remove/exclude participant record from active research datasets, intermediate files, and annotation queues.
6. Delete identifiable contact/consent linkage as required by approved policy (retain minimal withdrawal log if institution requires proof of compliance).
7. Confirm completion to requester within [TBD timeline].
8. Note limitation: anonymised aggregates already published may not be reversible.

## 6. Erasure/deletion procedure
- Triggered by withdrawal, retention expiry, or project end.
- Delete active copies from approved storage locations (working folders, approved backups per policy).
- Use institution-approved secure deletion/sanitisation methods.
- Maintain deletion log (date, dataset/file class, actor, method) without storing erased PII.

## 7. Data minimisation
- Collect only approved fields in data dictionary.
- No government IDs, passwords, financial data, or unrelated sensitive data.
- Make resume text and demographic fields optional.
- Use structured fields over free text where possible.
- Do not copy raw resumes into shared/model files.

## 8. Pseudonymisation
- Assign random/sequential pseudonymous `student_id` (e.g., STU_0001) at intake.
- Store `student_id` linkage (identity + contact + consent record) in a separate restricted file/table.
- Research datasets contain only `student_id` and approved research fields.
- Never publish linkage table.

## 9. Anonymisation / de-identification
- Remove/mask direct identifiers from free text: names, emails, phone numbers, addresses, roll numbers, social handles, URLs with identity, institution-identifying details where feasible.
- Generalise rare/quasi-identifying values where needed.
- Review de-identified outputs before sharing.
- Treat de-identified text as still potentially sensitive; keep restricted.

## 10. Access control
- Least-privilege, role-based access.
- Named authorised users only (PI/supervisor/custodian as approved).
- No shared accounts; individual institutional accounts.
- Access log/review period [TBD].
- No storage on personal/unapproved devices or public cloud folders.

## 11. Encryption and storage
- Store data only on institution-approved systems [TBD].
- Enable encryption at rest and in transit where supported (institution standard; do not invent specific certification).
- Password-protected/managed devices; MFA where available.
- Keep PII/consent linkage separate from research data.
- Backups only in approved systems; same access controls apply.

## 12. Retention
- Retention period: [TBD per institutional policy/ethics approval].
- Define start date (approval/collection end) and deletion date.
- Interim review at [TBD interval] for minimisation.
- After retention: delete or archive per approved institutional policy.

## 13. Incident/breach handling
- Report suspected breach immediately to PI/supervisor/institutional authority per policy [TBD].
- Contain access, preserve logs, assess scope, notify required institutional/ethics/legal contacts.
- Do not notify external parties except through authorised institutional process.

## 14. Prohibited actions
- No data collection before ethics approval.
- No distribution of consent form before approval.
- No scraping student profiles from third-party platforms.
- No public sharing of raw/identifiable data.
- No use for grading/placement decisions/commercial profiling.
