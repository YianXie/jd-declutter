// The stylesheet is active unless <html data-jd-declutter="off">. Defaulting to
// "on" in CSS means the clutter never flashes while storage is being read.
const apply = (enabled) => {
  if (enabled) delete document.documentElement.dataset.jdDeclutter;
  else document.documentElement.dataset.jdDeclutter = "off";
};

chrome.storage.sync.get({ enabled: true }).then(({ enabled }) => apply(enabled));

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "sync" && changes.enabled) apply(changes.enabled.newValue ?? true);
});
