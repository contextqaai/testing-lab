const runButton = document.querySelector("#run");
const downloadButton = document.querySelector("#receipt");
const status = document.querySelector("#status");
const results = document.querySelector("#results");
const host = document.querySelector("#fixture-host");
const criterion = "A task you add should still be there after you reload the page.";
const task = "Review sample PR";
let report;

function loadFrame(frame, navigate) {
  return new Promise((resolve, reject) => {
    function cleanup() {
      clearTimeout(timeout);
      frame.removeEventListener("load", loaded);
    }
    function loaded() {
      cleanup();
      resolve(frame.contentDocument);
    }

    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error("The sample page did not load."));
    }, 8000);
    frame.addEventListener("load", loaded);
    try {
      navigate();
    } catch (error) {
      cleanup();
      reject(error);
    }
  });
}

function requireReady(document) {
  if (document?.body?.dataset.fixtureState === "storage-unavailable") {
    throw new Error("This browser blocked sample storage. Allow site storage and retry.");
  }
  if (document?.body?.dataset.fixtureState !== "ready") {
    throw new Error("The sample page could not initialize. Open this page over HTTP or HTTPS and retry.");
  }
}

function hasTask(document) {
  return [...document.querySelectorAll("#tasks li")].some((item) => item.textContent === task);
}

async function check(mode, id) {
  const frame = document.createElement("iframe");
  frame.title = `${mode} sample application`;
  const fixtureId = `${id}-${mode}`;
  const url = new URL("fixture.html", location.href);
  url.search = new URLSearchParams({ id: fixtureId, mode });
  try {
    const initial = await loadFrame(frame, () => {
      frame.src = url.href;
      host.append(frame);
    });
    requireReady(initial);
    initial.querySelector("#task").value = task;
    initial.querySelector("form").requestSubmit();
    requireReady(initial);
    if (!hasTask(initial)) throw new Error("The task did not appear before reload.");

    const reloaded = await loadFrame(frame, () => frame.contentWindow.location.reload());
    requireReady(reloaded);
    const retained = hasTask(reloaded);
    return {
      mode,
      outcome: retained ? "pass" : "fail",
      observed: retained ? "The task was present after reload." : "The task disappeared after reload.",
      taskVisibleBeforeReload: true,
      taskVisibleAfterReload: retained,
    };
  } catch (error) {
    return { mode, outcome: "blocked", observed: error.message };
  } finally {
    frame.remove();
    try {
      sessionStorage.removeItem(`contextqa-first-pr-${fixtureId}`);
    } catch {
      // Blocked storage is already reflected in the result.
    }
  }
}

function render(check) {
  const verdict = document.getElementById(`${check.mode}-verdict`);
  verdict.dataset.state = check.outcome;
  verdict.textContent = { pass: "Passed", fail: "Failed", blocked: "Blocked" }[check.outcome];
  document.getElementById(`${check.mode}-observation`).textContent = check.observed;
}

runButton.addEventListener("click", async () => {
  runButton.disabled = true;
  downloadButton.hidden = true;
  results.hidden = true;
  status.textContent = "Running the same check on both sample builds…";
  const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  try {
    const checks = await Promise.all([check("baseline", id), check("regression", id)]);
    checks.forEach(render);
    report = {
      schemaVersion: 1,
      source: "local-browser-sample",
      scenario: "task-persistence",
      criterion,
      runAt: new Date().toISOString(),
      checks,
    };
    const [baseline, candidate] = checks;
    if (baseline.outcome === "pass" && candidate.outcome === "fail") {
      status.textContent = "Regression caught. Hold the candidate for review.";
    } else if (checks.some(({ outcome }) => outcome === "blocked")) {
      status.textContent = "A sample check was blocked. Review the details before drawing a conclusion.";
    } else {
      status.textContent = "The sample controls returned an unexpected result. Review both observations.";
    }
    results.hidden = false;
    downloadButton.hidden = false;
  } finally {
    runButton.disabled = false;
  }
});

downloadButton.addEventListener("click", () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: "application/json" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "contextqa-sample-check.json";
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

runButton.disabled = false;
