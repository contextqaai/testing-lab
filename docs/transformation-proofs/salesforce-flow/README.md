# Verify a Salesforce Workflow Rule to Flow migration

**Decision:** Can a Salesforce platform owner replace a legacy same-record field update without changing which opportunities stay marked for review?

This reference demonstrates a repeatable migration check. It includes a rule contract, legacy and candidate fixtures, a local verifier, and an approved-sandbox runbook. The verified result is from the local model on synthetic records. Salesforce-native migration execution is pending.

## Agreed behavior

An opportunity starting with **Review Required = false** is flagged when Amount reaches or exceeds **100,000.00**. A blank or lower amount produces no update. A flagged opportunity stays flagged after the amount decreases or after an unrelated edit. Clearing the flag is a separate process outside this reference. The amount is expressed in a single agreed currency.

| Inputs | Expected saved field |
| --- | --- |
| Blank or just below the threshold | Unchanged |
| Exactly at or just above the threshold | Flag set |
| Edit crosses the threshold | Flag set |
| Edit reduces the amount after the flag was set | Flag retained |
| Repeat save or unrelated edit after flagging | Flag retained |

The legacy fixture models an after-save Workflow Rule with one same-record field update. The candidate fixture models a before-save Flow setting the same field. The model tests the agreed field behavior across changes. Salesforce’s order of execution, effective user permissions, validation rules, and other automation require platform evidence. [Salesforce migration considerations](https://help.salesforce.com/s/articleView?id=sf.migrate_to_flow_tool_considerations.htm&language=en_US&type=5)

## From rule to release decision

```mermaid
flowchart TD
    A["Process owner approves field behavior and boundary cases"] --> B["Capture and replay the legacy rule in an approved sandbox"]
    B --> C["Build the candidate before-save Flow"]
    C --> D["Replay the same cases with the legacy writer inactive"]
    D --> E["Read back the exact saved records and review role behavior"]
    E --> F{"All required evidence current and accepted?"}
    F -->|Yes| G["Client release owner records go decision"]
    F -->|No| H["Hold and assign the gap or discrepancy"]
    H --> C
```

## Run the reference locally

Use Python 3.10 or later. No Salesforce credentials or packages are required.

```bash
python3 verify.py --out local-run.json
```

Open the [recorded local run](recorded-local-run.json). The legacy and candidate models met the expected field outcomes in all fixture cases. An intentionally stricter comparison missed the exact-threshold case, and the same acceptance contract caught the mistake. The command exits nonzero when the contract fails.

- [Business cases and expected records](fixtures/cases.json)
- [Legacy rule model](fixtures/legacy.json)
- [Candidate Flow model](fixtures/candidate.json)
- [Verifier and evidence receipt generator](verify.py)
- [Sandbox implementation and acceptance runbook](sandbox-runbook.md)

[Book a free working session for one Salesforce automation](https://contextqa.com/salesforce-release-testing/?utm_source=github&utm_medium=developer_referral&utm_campaign=testing_lab&utm_content=salesforce_flow_working_session)
