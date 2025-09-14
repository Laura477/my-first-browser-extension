function formatTime(ms) {
  const seconds = Math.floor(ms / 1000) % 60;
  const minutes = Math.floor(ms / 60000) % 60;
  const hours = Math.floor(ms / 3600000);
  return String(hours).padStart(2, '0') + ':' +
        String(minutes).padStart(2, '0') + ':' +
        String(seconds).padStart(2, '0');;
}

let startTime;
let timerInterval;

function updateStopwatch() {
    const now = Date.now();
    const elapsed = now - startTime;
    document.getElementById('stopwatch').textContent = formatTime(elapsed);
}

window.onload = function() {
    startTime = Date.now();
    updateStopwatch();
    timerInterval = setInterval(updateStopwatch, 1000);
};

window.addEventListener("unload", () => clearInterval(timerInterval));

/* 
document.addEventListener("DOMContentLoaded", () => {

  console.log("popup")

  const timeEl = document.getElementById("time");
  if (!timeEl) return;

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]?.url) return;
    const hostname = new URL(tabs[0].url).hostname;
    console.log(hostname)

    chrome.storage.local.get([hostname], (res) => {
      const stored = res[hostname] || 0;
      let sessionStart = res[hostname] ?? Date.now();

      // Update-Funktion
      const update = () => {
        const currentSession = Date.now() - sessionStart;
        const total = stored + currentSession;
        console.log(total)
        timeEl.textContent = formatTime(total);
      };

      // Sofort einmal anzeigen
      update();

      // Alle 1 Sekunde aktualisieren
      const interval = setInterval(update, 5000);

      // Optional: Stoppt das Intervall, wenn Popup geschlossen wird
      window.addEventListener("unload", () => clearInterval(interval));
    });
  });

}) */