# Salesforce sandbox implementation and acceptance runbook

## 1. Confirm the scope

Record the authorized sandbox organization ID, connection reference, business owner, API version, approved test users and scope. Agree which test actors and roles must see or edit the field. Define the fixture marker, actual API name of the review field, record type, currency, record creation prerequisites, notification policy and cleanup owner. Use test records that the sandbox owner can identify and remove.

Read the current Workflow Rule metadata and capture its revision, evaluation criteria, dependencies and field updates. Confirm whether another Flow, trigger, validation rule, approval or scheduled action also writes the field. Resolve differences between what the old configuration does and what the business owner expects. Keep a distinct decision for any intended behavior change.

## 2. Capture the legacy baseline

With the legacy rule operating and the candidate inactive, run the seven [reference cases](fixtures/cases.json) using fresh synthetic records. Record each step’s input, exact record ID in private receipts, expected value, REST or SOQL readback and reviewer. Add client-required persona, bulk, downstream, notification and timing cases to the acceptance ledger. Compare equivalent fixtures rather than reusing records carrying baseline side effects.

## 3. Build the candidate in Flow Builder

This recipe assumes one same-record update and an approved field. If the source has scheduling, related records, external actions or other writers, scope those behaviors separately.

1. In the approved sandbox, create a **record-triggered Flow** on Opportunity for **a record is created or updated**. Optimize for **Fast Field Updates**.
2. Configure entry conditions **Amount Is Null = False** and **Amount Greater Than or Equal = 100000** with **All Conditions Are Met**. For updates, select **Every time a record is updated and meets the condition requirements**. Confirm these options and their semantics in the target org.
3. Add an Assignment to set the agreed **Review Required** field on **$Record** to **True**. Leave the field unchanged when entry criteria are not met.
4. Save as a draft. Record the Flow version, elements, field bindings and any dependencies. In an approved test window, activate only the intended writer for each comparison. Capture the previous active versions so the sandbox owner can restore the original state.

Salesforce’s Migrate to Flow tool can also generate a candidate for supported rules. Inspect its generated entry conditions and assignment before using it. [Salesforce migration tool](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&language=en_US&type=5) · [Salesforce sandbox migration practices](https://help.salesforce.com/s/articleView?id=sf.flow_migrate_to_flow_best_practices.htm&language=en_US&type=5)

## 4. Replay and record the decision

Run equivalent fixtures as each agreed persona. After each save, query the exact created record and record the observed field value. Verify approved role visibility in Lightning where required. If other automation or notifications are in scope, capture their outcomes with the same case ID. Run the exact-threshold case explicitly. Add a representative bulk save when bulk loads are a real path.

| Decision field | Capture |
| --- | --- |
| Rule and expectation | Rule/version, case ID, expected field and any intended change |
| Execution scope | Sandbox, test role, record type, currency, baseline and candidate versions |
| Observations | Baseline and candidate saved values, response or screenshot reference, pass/fail/blocked |
| Release disposition | Acceptance owner, remaining gaps, rollback plan and next action |
| Cleanup | Remove only run-owned fixtures, verify cleanup with readback, restore agreed sandbox state |

The release owner records a **go** decision after mandatory checks have current accepted evidence. When a role, outcome or integration is blocked, record who owns it and retain the release hold for the affected scope. Share sanitized, reviewed evidence and keep raw org identifiers, records, credentials and provider logs in the approved private system.
