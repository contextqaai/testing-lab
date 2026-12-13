const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { chromium } = require('playwright-core');

const [buildPath, outputPath] = process.argv.slice(2);
if (!buildPath || !outputPath) {
  console.error('Usage: npm test -- <angular-dist-browser-directory> <output-directory>');
  process.exit(2);
}
const buildDir = path.resolve(buildPath);
const evidenceDir = path.resolve(outputPath);
const pinnedBaseline = 'dc0dec5d0ae1c812a251414fa1d4110b84a1b6c43e79cfb14487f3a10fa4b9de';
const origin = 'http://contextqa-reference.test';
const types = { '.js': 'application/javascript', '.html': 'text/html', '.css': 'text/css', '.ico': 'image/x-icon' };
const todoService = 'todos=[];addItem(t){let n={title:t,completed:!1};this.todos.push(n)}';
const patchedTodoService = 'todos=JSON.parse(localStorage.getItem("contextqa.reference.todos")??"[]");save(){localStorage.setItem("contextqa.reference.todos",JSON.stringify(this.todos))}addItem(t){let n={title:t,completed:!1};this.todos.push(n);this.save()}';
const replacements = [
  [todoService, patchedTodoService],
  ['this.todos.splice(n,1)}clearCompleted()', 'this.todos.splice(n,1);this.save()}clearCompleted()'],
  ['this.todos.filter(t=>!t.completed)}toggleAll', 'this.todos.filter(t=>!t.completed);this.save()}toggleAll'],
  ['for(let n of this.todos)n.completed=t}getItems', 'for(let n of this.todos)n.completed=t;this.save()}getItems']
];

function patchBundle(original) {
  let candidate = original;
  for (const [before, after] of replacements) {
    assert.equal(candidate.split(before).length, 2, 'Patch anchor must match just once');
    candidate = candidate.replace(before, after);
  }
  return candidate;
}
const digest = value => crypto.createHash('sha256').update(value).digest('hex');

async function runBuild(browser, assets, treatment, iteration) {
  const page = await browser.newPage({ viewport: { width: 1050, height: 760 } });
  const errors = [];
  page.setDefaultTimeout(5000);
  page.on('pageerror', error => errors.push(error.message));
  // Fulfill a virtual origin from local files and block all other network requests.
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    const name = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    const body = url.origin === origin ? assets.get(name) : undefined;
    return body ? route.fulfill({ contentType: types[path.extname(name)], body }) : route.abort();
  });
  const first = 'Approve staging cutover';
  const second = 'Check invoice export';
  const input = page.locator('.new-todo');
  const list = page.locator('.todo-list li');
  const checkResults = [];
  const check = (name, value) => checkResults.push({ name, passed: Boolean(value) });
  const add = async title => {
    await input.fill(title);
    await input.press('Enter');
  };
  try {
    await page.goto(origin);
    const angularVersion = await page.locator('[ng-version]').first().getAttribute('ng-version');
    assert.match(angularVersion, /^21\./);
    await add(first);
    await add(second);
    await list.nth(1).waitFor();
    check('Create two distinct tasks', (await list.allTextContents()).join(' ').includes(first) && await list.count() === 2);
    await page.locator('input.toggle-all').check();
    await page.locator('.todo-list li.completed').nth(1).waitFor();
    check('Mark both tasks complete', await page.locator('.todo-list li.completed').count() === 2);
    if (iteration === 1) await page.screenshot({path: path.join(evidenceDir, 'screenshots', treatment+'-before-reload.png')});
    await page.reload();
    await input.waitFor();
    check('Keep both task titles after reload', await list.count() === 2 && (await list.allTextContents()).join(' ').includes(second));
    check('Keep completion state after reload', await page.locator('.todo-list li.completed').count() === 2);
    if (iteration === 1) await page.screenshot({path: path.join(evidenceDir, 'screenshots', treatment+'-after-reload.png')});
    // Give the cleanup assertion identical starting data in both builds.
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await add('Cleanup validation');
    await list.first().waitFor();
    await page.locator('input.toggle-all').check();
    await page.getByRole('button', { name: 'Clear completed' }).click();
    await list.first().waitFor({ state: 'detached' });
    await page.reload();
    await input.waitFor();
    check('Clear completed tasks and keep them cleared after reload', await list.count() === 0);
    assert.deepEqual(errors, [], 'Browser emitted runtime errors');
    return { treatment, iteration, angularVersion, checks:checkResults };
  } finally { await page.context().close(); }
}

async function main() {
  const names = await fs.readdir(buildDir);
  const assets = new Map(await Promise.all(names.map(async name => [name, await fs.readFile(path.join(buildDir,name))])));
  const bundle = names.find(name => name.startsWith('main-') && name.endsWith('.js'));
  const baselineText = assets.get(bundle).toString('utf8');
  assert.equal(digest(baselineText), pinnedBaseline, 'Use the baseline commit listed in README.md');
  const candidateText = patchBundle(baselineText);
  await fs.mkdir(path.join(evidenceDir, 'screenshots'), { recursive: true });
  await fs.mkdir(path.join(evidenceDir, 'receipts'), { recursive: true });
  const candidate = new Map(assets);
  candidate.set(bundle, Buffer.from(candidateText));
  const executablePath = process.env.PROOF_CHROMIUM;
  const browser = await chromium.launch(executablePath ? { executablePath } : {});
  try {
    const runs = [];
    for (const [label, files] of [['baseline',assets],['candidate',candidate]]) {
      for (let iteration=1; iteration<=3; iteration++) runs.push(await runBuild(browser,files,label,iteration));
    }
    const result = {
      experiment: 'Task persistence in the Angular TodoMVC reference app',
      scope: 'Local Playwright execution on an open-source-derived Angular reference app and a local persistence patch. No framework-version change and no Ship or ContextQA product execution.',
      dateUtc: new Date().toISOString(),
      chromium: browser.version(),
      baselineSha256: digest(baselineText),
      candidateSha256: digest(candidateText),
      limitations: ['Patch applied to the prebuilt bundle in memory', 'Synthetic task data', 'Checkbox-by-checkbox edits and cross-tab synchronization were not in scope', 'No migration or customer ROI measured'],
      runs
    };
    await fs.writeFile(path.join(evidenceDir,'receipts','angular-reference.json'),JSON.stringify(result,null,2)+'\n');
    for (const run of runs) {
      const expected = run.treatment === 'baseline' ? [true, true, false, false, true] : Array(5).fill(true);
      assert.deepEqual(run.checks.map(check => check.passed), expected, `Unexpected result in ${run.treatment} run ${run.iteration}`);
    }
    console.log('Reproduced both persistence failures on the baseline. The candidate passed all agreed checks.');
  } finally { await browser.close(); }
}

main().catch(error=>{ console.error(error); process.exitCode=1; });
