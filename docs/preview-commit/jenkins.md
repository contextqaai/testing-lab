# Both previews returned 200. Jenkins blocked one.

A CI job can give you a green check for the wrong deployment. We gave two preview fixtures the same Dashboard heading and different build revisions. The [browser run](sample-receipt.json) returned HTTP 200 and passed basic smoke checks against both. The revision check blocked the stale one.

We ran the same comparison in two Jenkins Freestyle jobs using local copies of those HTML fixtures. Both jobs found the Dashboard. Jenkins recorded **FAILURE** for the stale revision and **SUCCESS** for the matching one. The [Jenkins receipt](jenkins-receipt.json) records the revision each build expected and the revision it observed.

| Fixture | Dashboard present | Served revision | Jenkins result |
| --- | --- | --- | --- |
| Stale | Yes | `a16f02bf` | Failure |
| Matching | Yes | `b72e9c04` | Success |

## Try it in Jenkins

Use a disposable Freestyle job with the lab repository checked out and Node.js on the agent. Add an **Execute shell** build step and run this from the repository root.

```sh
node docs/preview-commit/verify.mjs docs/preview-commit/stale.html b72e9c0412acbf50ec1a9444fd166f07060e71ef
```

Run again with `current.html`. Jenkins should fail the first build and pass the second. You can run the same commands locally to see the JSON output and exit status. These are synthetic revisions in static files. The separate [browser exercise](https://contextqaai.github.io/testing-lab/preview-commit/) serves the fixtures over HTTP.

## Apply the check to a deployment

1. Pass CI the full revision from the build that produced the preview. Use the merge revision if that is what your build deployed.
2. Have the deployment expose its revision in build-generated metadata. Read it from the immutable preview you intend to test. Block the run when it is missing or different.
3. Run the user-facing assertion against that same preview. Record the URL, both revisions, and the result in a receipt the PR reviewer can inspect.

This makes a bad deployment target distinguishable from a failing feature assertion. It also gives an AI coding agent the exact build and failure to investigate.

[ContextQA Testing Lab exercise](README.md) · [ContextQA AI software factory guide](https://contextqa.com/ai-software-factory/?utm_source=github&utm_medium=developer_referral&utm_campaign=contextqa_testing_lab&utm_content=jenkins_preview_story)
