# Factory examples for your coding agent

These are prompts you can inspect and paste into a supported client after connecting the official MCP service. The examples do not install a plugin or modify repository policy.

## Select the first skill by outcome

| What you need | Existing skill to evaluate in your approved installation | First useful output |
| --- | --- | --- |
| Confirm the connection | `cqa-init` and `cqa-environments` | Selected workspace, reachable preview and one relevant case |
| Verify a pull request | `cqa-impact`, then `cqa-regression` | A reviewed set of cases with a scoped result and evidence |
| Reproduce a bug | `cqa-bug-repro`, then `cqa-debug` if needed | A baseline failure or a specific missing requirement, role or fixture |
| Ship a feature | `cqa-author`, `cqa-suites-and-plans`, then `cqa-regression` | Criterion-to-case mapping and actual results on the deployed revision |

## Verify a PR

> Read the selected PR and the approved acceptance criterion. Compare the PR head SHA with the deployment metadata. Show one direct acceptance case and explain any relevant existing regression case. Identify excluded or blocked checks. Ask me to approve the target, test identity and expected usage. After approval, execute the agreed scope and return the actual observed assertion, result ID, deployed SHA and evidence link. Do not change cases or merge.

## Reproduce a bug

> Read the report and use the approved staging environment with synthetic data. Before changing code, identify the expected behavior, the actual result and the fixture needed to distinguish the two. Ask for approval before execution. If the issue is reproduced, return the first differing step and its evidence. If blocked, name the missing input. After a fix is deployed and approved for retest, run the same assertion again.

## Ship a feature

> Turn the approved ticket criteria into versioned observable checks. Ask about ambiguous product behavior before execution. Have a reviewer approve the cases and their exclusions. Run against the candidate preview after confirming its deployed SHA. If the repo owner later merges and deploys the merge revision, replay the required scope on that build and provide separate result IDs for the two runs.

## Evidence examples

| Criterion | Build | Observed behavior | Decision |
| --- | --- | --- | --- |
| Task remains after reload | Sample baseline | Task remains | Baseline check passed |
| Task remains after reload | Sample candidate | Task disappears | Hold the sample candidate |
| Task remains after reload | Unverified preview | Served revision differs from the requested SHA | Blocked pending the correct deployment |

A proposed or generated case is a plan. Use an execution result for a verdict. Keep blocked checks, exclusions and runtime setup issues visible in review. Publish only synthetic sample evidence.
