# Pilot evidence and cutover worksheet

Use one record per workflow. Agree who signs off, which environment can be used, and which behaviors have to pass before implementation starts. Share sanitized evidence through the client’s approved channel.

| Field | What to capture |
| --- | --- |
| Decision and deadline | The milestone, why it is urgent, and who can approve or hold it |
| Delivery owner | Who implements, who independently verifies, and who owns the release |
| Baseline and candidate | Versions, build or configuration identifiers, environment, role, and comparable input data |
| Acceptance | Expected business state, required checks, agreed tolerances, and blockers that trigger a hold |
| Evidence | Actual business state, screenshot or run reference, timestamp, and pass / fail / blocked per check |
| Decision record | Proceed or hold, remaining gaps, business impact, owner, and next check |

## Salesforce Flow

Start with one legacy automation and a change to an approved sandbox. Compare the decision and record changes for the same cases across legacy and Flow paths. Record notifications and scheduled side effects when applicable. Include the relevant actor and approver roles in the comparison. The process owner signs off the affected branches before activating the replacement.

## SAP S/4HANA

Start with one transaction such as procure-to-pay. Agree the checkpoints with the business owner and ledger fields or totals with finance. Retain the source and target evidence for the agreed document states, amounts, currency, and exceptions. Record the variance and owner before the release decision. A real conversion result requires approved source and target SAP landscapes.

## Security remediation

Start with an existing finding and the release containing its fix. The security owner supplies the approved retest disposition. The application owner reviews the business workflow regression evidence. Record the versions checked and keep blocked checks open with a named owner.

## Example filled decision

In the [Angular reference](angular/README.md), the baseline lost both completed tasks on reload. On the candidate, the same browser workflow retained the two titles and their completed states. The evidence supports accepting persistence within that scoped reference workflow. The report keeps the framework version and build digests alongside the screenshots.
