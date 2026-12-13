"""Evaluate the reference acceptance contract with local fixtures."""
from copy import deepcopy
from decimal import Decimal
import argparse
import hashlib
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
FIXTURES = HERE / "fixtures"


def load(name):
    payload = (FIXTURES / name).read_bytes()
    return json.loads(payload), hashlib.sha256(payload).hexdigest()


def evaluate(config, events):
    condition = config["when"]
    field = condition["field"]
    operator = condition["operator"]
    threshold = Decimal(condition["value"])
    if field != "amount" or operator not in {">=", ">"}:
        raise ValueError(f"Unsupported reference condition: {condition}")
    if config["assign"] != {"reviewRequired": True}:
        raise ValueError("This reference only supports setting reviewRequired to true.")

    record = {"reviewRequired": False}
    outputs = []
    for event in events:
        if set(event) - {"amount", "name"}:
            raise ValueError("Unsupported fixture input field.")
        record.update(event)
        amount = record.get(field)
        if amount is not None:
            value = Decimal(amount)
            matches = value >= threshold if operator == ">=" else value > threshold
            if matches:
                record.update(config["assign"])
        outputs.append(record["reviewRequired"])
    return outputs


def verify():
    legacy, legacy_hash = load("legacy.json")
    candidate, candidate_hash = load("candidate.json")
    cases, case_hash = load("cases.json")
    # Prove the acceptance contract rejects a common conversion mistake.
    incorrect = deepcopy(candidate)
    incorrect["when"]["operator"] = ">"
    if len({case["id"] for case in cases}) != len(cases):
        raise ValueError("Fixture IDs must be unique.")
    results = [
        {
            "id": case["id"],
            "expected": case["expected"],
            "legacy": evaluate(legacy, case["events"]),
            "candidate": evaluate(candidate, case["events"]),
            "strict_boundary_variant": evaluate(incorrect, case["events"]),
        }
        for case in cases
    ]
    passing = all(row["legacy"] == row["candidate"] == row["expected"] for row in results)
    caught = [row["id"] for row in results if row["strict_boundary_variant"] != row["expected"]]
    return {
        "execution": "Local Python model with synthetic records; no Salesforce runtime",
        "scope": "One same-record update with an inclusive amount threshold",
        "native_sandbox_status": "not_run",
        "fixtures_sha256": {"legacy": legacy_hash, "candidate": candidate_hash, "cases": case_hash},
        "contract_pass": passing and caught == ["at-threshold"],
        "strict_boundary_variant_rejected_by": caught,
        "results": results,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, help="Write the JSON receipt to this path")
    args = parser.parse_args()
    result = verify()
    encoded = json.dumps(result, indent=2) + "\n"
    if args.out:
        args.out.write_text(encoded, encoding="utf-8")
    print(encoded, end="")
    return 0 if result["contract_pass"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
