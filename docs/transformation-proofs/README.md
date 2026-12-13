# Evidence for software changes and migrations

See the change, inspect the result, and decide what would count as success on your own application. Each reference identifies its environment, the behavior checked, and the decision it supports.

| Change you need to ship | Evidence you can inspect | First working session |
| --- | --- | --- |
| Modernize an Angular application | [Reproduce a UI regression and verify the fix](angular/README.md). Local browser runs show completed work disappearing on reload before the fix and surviving after the fix. Both runs use the same Angular version. | Bring one critical journey, the source and target versions, and the upgrade date. Pick the behavior that must survive cutover. |
| Move legacy Salesforce automation to Flow | [Runnable Flow acceptance reference and sandbox runbook](salesforce-flow/README.md), plus the [Salesforce Playwright starter and native API companion](https://github.com/contextqaai/salesforce-playwright-starter/releases/tag/v0.2.0) and [Salesforce readiness review](https://contextqa.com/salesforce-release-testing/?utm_source=github&utm_medium=developer_referral&utm_campaign=testing_lab&utm_content=transformation_proofs_salesforce). The API reference verifies lead conversion, case closure and required-field rejection in one test org. | Bring one legacy automation and its expected decisions, record changes and notifications. Set up a paired sandbox run for Flow parity. |
| Verify an SAP S/4HANA cutover | [SAP Fiori / CAP source sample](https://github.com/contextqaai/testing-lab-sap-fiori-cap) and [transaction sign-off worksheet](cutover-worksheet.md). The sample uses UI5 and CAP. A conversion proof requires approved source and target SAP systems. | Bring one transaction that finance or operations must sign off. Agree which business records and ledger totals need to reconcile. |
| Move a test suite off an incumbent tool | [IBM case study](https://www.ibm.com/case-studies/contextqa) covers ContextQA’s migration of plain-English Excel tests. [ContextQA migration guide](https://contextqa.com/migrate/?utm_source=github&utm_medium=developer_referral&utm_campaign=testing_lab&utm_content=transformation_proofs_tool_migration) describes the delivery approach. | Bring representative tests from one incumbent tool. Compare outcomes on equivalent data and measure conversion effort and exceptions. |
| Close a known security finding or verify a release gate | [Security patch case on the Ship-connected Docs Evidence repo](ship-security-patch/README.md), plus the [pilot evidence worksheet](cutover-worksheet.md#security-remediation). See the dependency update, before-and-after checks, and Ship’s PR check. | Bring one customer-owned finding, an approved retest outcome, and the workflow the patch could affect. |

## How one urgent change becomes a verified outcome

```mermaid
flowchart LR
    A["Buyer brings one workflow and a deadline"] --> B["Free workshop and initial evidence review"]
    B --> C["Agree a priced scope and business acceptance checks"]
    C --> D["Capture baseline on the agreed version"]
    D --> E["Implement, co-deliver or verify the change"]
    E --> F["Replay checks and capture the outcome"]
    F --> G{"Critical checks accepted?"}
    G -->|Yes| H["Client decides whether to release"]
    G -->|No| I["Assign gaps and rerun affected checks"]
    I --> E
```

### How to use the evidence

Read the short result first, then inspect the versioned source, assertions and saved artifacts. For your own engagement, agree one business outcome and an acceptance owner before changing anything. Use the [pilot worksheet](cutover-worksheet.md) to record the baseline, candidate, evidence, and decision.

A free working session and initial evaluation cover one workflow. Implementation, broader migration work, and ongoing verification are scoped as paid milestones. [Request a working session with ContextQA](https://contextqa.com/book-a-demo/?utm_source=github&utm_medium=developer_referral&utm_campaign=testing_lab&utm_content=transformation_proofs_working_session)
