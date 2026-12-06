import { isValidSiteURL } from "./shared/services/validation";
import { replaceTextNodes } from "./shared/services/replaceText";
import { migrateLegacyOptions, restoreOptions } from "./shared/services/store";

chrome.runtime.onInstalled.addListener(async ({ reason }) => {
  if (reason === "update") {
    await migrateLegacyOptions();
  }
});

chrome.action.onClicked.addListener(async (tab) => {
  if (tab.id === undefined || !isValidSiteURL(tab.url ?? "")) {
    return;
  }
  try {
    const { replacementText, ignoreSelectors } = await restoreOptions();
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: replaceTextNodes,
      args: [replacementText, ignoreSelectors.split("\n")],
    });
  } catch (e) {
    console.error(e);
  }
});
