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

For Codex, [open the ContextQA setup steps](https://contextqaai.github.io/testing-lab/first-pr/setup.html#codex). Start from the directory in the desktop app and read an existing result. The same guide covers the manual MCP route for CLI and IDE users.

For Cursor, use the [official Marketplace plugin](https://cursor.com/marketplace/mcp/contextqa) or run `/add-plugin contextqa` in chat. Finish ContextQA sign-in and use the [read-only workspace check](https://contextqaai.github.io/testing-lab/first-pr/setup.html#cursor) before asking the agent to generate or execute a test. [Run tests from Cursor](https://contextqa.com/blog/run-tests-from-cursor/?utm_source=github&utm_medium=developer_referral&utm_campaign=contextqa_testing_lab&utm_content=first_pr_readme_cursor) shows how to choose a test and inspect its evidence.

When switching to your repo, use a reachable authorized preview, confirm its deployed revision, understand which permission and execution credits the run requires, and use managed test identities. Approve the run only after checking the assertion and scope. Remove only the ContextQA entry you added if you want to disconnect, and follow the client controls to revoke access. Reuse the [Factory examples](EXAMPLES.md) as reviewed prompts after setup.

Read the [ContextQA Factory guide](https://contextqa.com/ai-software-factory/?utm_source=github&utm_medium=developer_referral&utm_campaign=contextqa_testing_lab&utm_content=first_pr_readme) or use the [manual TodoMVC persistence lab](https://github.com/contextqaai/testing-lab-html-todomvc/blob/master/lab/README.md) to practice on a published learning app.
