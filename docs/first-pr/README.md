# Verify your first pull request

Start with the [no-login sample](https://contextqaai.github.io/testing-lab/first-pr/), then [connect your own preview](https://contextqaai.github.io/testing-lab/first-pr/setup.html) when ready. The sample runs two temporary task fixtures in your browser, adds the same task to each and performs an actual reload. The candidate intentionally omits persistence. A correct sample run shows the baseline passing and the candidate failing. The downloadable JSON records the observed behavior. It is a browser sample receipt.

## Review this branch locally

From the repository root, serve the existing Pages directory with Python 3:

```sh
python3 -m http.server 8000 --directory docs
```

Open `http://localhost:8000/first-pr/`. Run it twice and download the JSON. Repeat at a mobile viewport. To inspect the setup separately, visit `/first-pr/setup.html`. Direct file opening is unsupported because the exercise uses same-origin fixtures.

## Use it with your coding client

The [official MCP setup](https://mcp.contextqa.com/docs) documents Claude Code, Codex and Cursor. Review the configuration, complete its sign-in manually and start with a read-only request to verify your account, workspace, saved case and environment. The sample needs no configuration, account or credits.

When switching to your repo, use a reachable authorized preview, confirm its deployed revision, understand which permission and execution credits the run requires, and use managed test identities. Approve the run only after checking the assertion and scope. Remove only the ContextQA entry you added if you want to disconnect, and follow the client controls to revoke access. Reuse the [Factory examples](EXAMPLES.md) as reviewed prompts after setup.

Read the [ContextQA Factory guide](https://contextqa.com/ai-software-factory/?utm_source=github&utm_medium=developer_referral&utm_campaign=contextqa_testing_lab&utm_content=first_pr_readme) or use the [manual TodoMVC persistence lab](https://github.com/contextqaai/testing-lab-html-todomvc/blob/master/lab/README.md) to practice on a published learning app.
