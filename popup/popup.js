document.documentElement.lang = chrome.i18n.getMessage("lang");
document.title = chrome.i18n.getMessage("name");
document.getElementById("label").textContent = chrome.i18n.getMessage("toggle");

const checkbox = document.getElementById("enabled");

chrome.storage.sync.get({ enabled: true }).then(({ enabled }) => {
  checkbox.checked = enabled;
});

checkbox.addEventListener("change", () => {
  chrome.storage.sync.set({ enabled: checkbox.checked });
});
