# Verify that completed work survives an Angular change

A reload erased completed work in the Angular TodoMVC reference app. The lab reproduces that behavior in the browser, applies a scoped persistence change, and reruns the same checks. With the candidate build, both the task titles and their completion state survived reload in every recorded session.

| Baseline after reload | Candidate after reload |
| --- | --- |
| ![The task list is empty after refresh](evidence/baseline-after-reload.png) | ![Both completed tasks are still visible after refresh](evidence/candidate-after-reload.png) |

**Acceptance.** Create two tasks, mark both complete, reload and verify that the titles and completion state remain. Separately verify that clearing completed work persists across reload. The same browser checks are repeated in fresh sessions on each build.

## Reproduce the result

Run from this directory. Use Node.js 20 or later and Chromium installed by Playwright. The source checkout is separate so the exercise leaves the reference repo untouched.

```sh
git clone https://github.com/contextqaai/testing-lab-html-todomvc.git ../todomvc-reference
git -C ../todomvc-reference checkout --detach dab5ac5d1f6c9ffc9e4fb8286a4bc56bbc028417
npm ci
npx playwright-core install chromium
npm test -- ../todomvc-reference/examples/angular/dist/browser ./local-results
```

Open `local-results/screenshots/` and `local-results/receipts/angular-reference.json`. The command exits with an error if the baseline is wrong or if either observed outcome differs from the agreed checks. The browser serves local assets and blocks other network requests during each test. You can point `PROOF_CHROMIUM` at a local Chromium executable when reproducing an exact browser version.

## Evidence and scope

- [Pinned app source and upstream attribution](https://github.com/contextqaai/testing-lab-html-todomvc/tree/dab5ac5d1f6c9ffc9e4fb8286a4bc56bbc028417/examples/angular)
- [Recorded run with build digests and assertions](evidence/recorded-run.json)
- [Playwright runner and bounded bundle patch](run.cjs)

The exercise uses synthetic tasks and **the same Angular 21.2.11 version on both builds**. The candidate applies the persistence change in memory to a prebuilt bundle. The browser run demonstrates functional verification of a change. A framework upgrade, cross-tab behavior, individual-item edits, and product or customer performance are outside this run’s scope.

[Bring your own modernization deadline and critical workflow](https://contextqa.com/book-a-demo/?utm_source=github&utm_medium=developer_referral&utm_campaign=testing_lab&utm_content=angular_workflow_proof)
