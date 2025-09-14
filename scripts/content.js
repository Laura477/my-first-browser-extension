/* TODO

let startTime = Date.now();

window.addEventListener("beforeunload", () => {
  const timeSpent = Date.now() - startTime;
  chrome.storage.local.get([location.hostname], (res) => {
    const current = res[location.hostname] || 0;
    chrome.storage.local.set({ [location.hostname]: current + timeSpent });
  });
}); */