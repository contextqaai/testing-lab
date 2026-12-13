# Patch an image dependency without breaking screenshot editing

A security update is only useful if it closes the affected version and keeps the workflow people rely on. This case uses the ContextQA Docs Evidence repository, where teams crop, outline, and redact images before sharing guides.

| Evidence | Before | Patch candidate |
| --- | --- | --- |
| Hosted Pillow pin | 12.1.1 | 13.0.0 |
| GitHub Advisory Database matches for that exact Pillow version | 25 | No matches returned |
| Ordinary screenshot editing checks | Passed | Passed |
| Candidate repository regression suite | | 195 tests passed locally |

The [patch PR](https://github.com/contextqaai/contextqa-docs-evidence/pull/15) updates both the hosted dependency declaration and the deployed lock. The tested environments installed their respective locks under Python 3.12. The Docker runtime already uses Python 3.12. Advisory counts describe the selected Pillow releases at the time of the lookup.

[Machine-readable evidence](patch-verification.json)

## What each step proved

```mermaid
flowchart LR
    A["Match the pinned dependency to published advisories"] --> B["Open an isolated PR with the fixed release"]
    B --> C["Run the same benign image regression checks on both locks"]
    B --> D["Ship receives the exact PR commit and evaluates impact"]
    C --> E["Review package, functional and Ship evidence together"]
    D --> E
    E --> F{"Evidence sufficient for this release?"}
    F -->|Yes| G["Release owner makes the rollout decision"]
    F -->|No| H["Assign the missing check and hold the release"]
```

- **Identify the affected version.** Codex checked the committed Pillow pin against public advisories and selected the upstream fixed release. [Pillow project advisory index](https://github.com/python-pillow/Pillow/security/advisories)
- **Apply and independently check the patch.** Codex updated the two dependency pins and tested crop geometry and pixels, redaction and metadata removal, outline rendering, and out-of-bounds edit rejection using ordinary synthetic images. Both locks installed cleanly and the same checks passed.
- **Verify with Ship.** On the exact patch commit, Ship completed impact analysis and reported 11 affected cases. Its [PR comment](https://github.com/contextqaai/contextqa-docs-evidence/pull/15#issuecomment-7675473716) queued six existing tests and suggested three new cases. Ship also warned that four selected cases could exercise the wrong environment because of test bindings. GitHub showed no deployment for the patched commit at evidence collection. The green check records impact analysis. A hosted regression result still needs evidence tying the tested deployment to the patch.

## Exact-commit preview and Ship follow-up

The exact PR commit, `1e6a6bc8e8637d98e84d32c5c09d44893e93dcf1`, built successfully and ran in an authenticated, loopback-only preview with a fresh PostgreSQL 17.12 database. [Local preview receipt](local-preview-receipt.json)

| Layer | What was verified |
| --- | --- |
| Function | The same crop, outline, redaction, and edit-boundary checks passed on both Pillow versions. |
| Web | The React build succeeded, all 19 frontend tests passed, and the running preview served the built frontend. |
| API | The running preview returned HTTP 401 for a protected endpoint without a session and HTTP 200 after local authentication. The private response included `Cache-Control: no-store`. |
| Database | All seven migrations applied to a disposable database. The hosted suite passed all 68 tests under each dependency lock, including access-control and persisted-record assertions. |
| Dependency advisories | Public advisory queries returned no matches for the 37 versions in the candidate hosted lock when checked. These are point-in-time results within the queried sources. |

**Separate Ship run.** [Analysis 43](https://ship-5.contextqa.com/td/1/pull-requests/43) records pre-merge run **279**, with one passed case and five failed cases. The run did not establish a deployment binding for the patched commit. ContextQA recorded screenshots for run steps, but they are excluded from this case study because they cannot show the expected build. A hosted rerun needs an authenticated nonproduction preview reachable from Ship, with test URL bindings verified for the patched commit.

The confirmed security finding is the outdated Pillow dependency. The checks above verify the patch and selected safeguards across app layers. They do not establish that the web, API, or database is free of vulnerabilities.

## Inspect or repeat the evidence

1. Review the [pinned candidate commit](https://github.com/contextqaai/contextqa-docs-evidence/commit/1e6a6bc8e8637d98e84d32c5c09d44893e93dcf1) and the [baseline runtime lock](https://github.com/contextqaai/contextqa-docs-evidence/blob/70c38d270df7b1e696bcd9b09cfd30e41035a547/requirements-hosted.lock).
2. In an isolated Python 3.12 environment, install one reviewed lock at a time. Run the same tests from the candidate checkout with each environment:

   ```bash
   python -m pip check
   python -m unittest discover -s tests-hosted -p test_media_editor.py -v
   ```

3. Check GitHub’s current advisory records for each package version. Results can change as new advisories are published:

   ```bash
   gh api -X GET advisories -f ecosystem=pip -f 'affects=pillow@13.0.0' --paginate \
     --jq '.[] | {id: .ghsa_id, severity, url: .html_url}'
   ```

4. Review the **ContextQA impact** check against the candidate commit and confirm the test environment is bound to the patched build before using it for release sign-off.

This is a repository-level patch evaluation. A production rollout needs a release decision and evidence tied to the deployed version. The advisory lookup checks one dependency and version. The functional checks exercise four editing behaviors.

[See the patch and GitHub checks](https://github.com/contextqaai/contextqa-docs-evidence/pull/15/checks) · [Request a working session for one security patch](https://contextqa.com/book-a-demo/?utm_source=github&utm_medium=developer_referral&utm_campaign=testing_lab&utm_content=ship_security_patch)
