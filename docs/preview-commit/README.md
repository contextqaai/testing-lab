# The preview is green. Is it even running your commit?

Run the exercise with Python 3 and a browser. No dependencies or accounts are required.

```sh
git clone https://github.com/contextqaai/testing-lab.git
cd testing-lab
git rev-parse HEAD
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [the local exercise](http://localhost:8000/preview-commit/) and select **Run both checks**. Both fixtures pass the smoke check. The stale preview is **BLOCKED** and the matching preview is **PASSED**. Download the JSON to compare expected and served revisions, or inspect the [recorded browser receipt](sample-receipt.json). Keep your tested Git revision alongside a fresh receipt.

[Run the same revision check in Jenkins](jenkins.md) and inspect both build results.

[Apply the fix to your deployment](https://learning.contextqa.com/developer-lab/preview-commit) · [ContextQA Software Factory](https://contextqa.com/ai-software-factory/?utm_source=github&utm_medium=developer_referral&utm_campaign=contextqa_testing_lab&utm_content=preview_commit_readme)
