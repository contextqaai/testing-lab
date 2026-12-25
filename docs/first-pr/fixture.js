const parameters = new URLSearchParams(location.search);
const fixtureId = parameters.get("id");
const mode = parameters.get("mode");
const taskList = document.querySelector("#tasks");

if (/^[a-z0-9-]{1,80}$/.test(fixtureId ?? "") && ["baseline", "regression"].includes(mode)) {
  const storageKey = `contextqa-first-pr-${fixtureId}`;
  const input = document.querySelector("#task");

  try {
    // The regression deliberately omits persistence. The task still appears before reload.
    const tasks = mode === "baseline" ? JSON.parse(sessionStorage.getItem(storageKey) ?? "[]") : [];
    function showTask(value) {
      const item = document.createElement("li");
      item.textContent = value;
      taskList.append(item);
    }

    tasks.forEach(showTask);
    document.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      const task = input.value.trim();
      if (!task) return;
      try {
        if (mode === "baseline") sessionStorage.setItem(storageKey, JSON.stringify([...tasks, task]));
        tasks.push(task);
        showTask(task);
      } catch {
        document.body.dataset.fixtureState = "storage-unavailable";
      }
      input.value = "";
    });
    document.body.dataset.fixtureState = "ready";
  } catch {
    document.body.dataset.fixtureState = "storage-unavailable";
  }
}
