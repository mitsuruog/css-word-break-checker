import "./options.css";

import { applyMassage } from "./shared/services/i18n";
import { isValidCSSSelector } from "./shared/services/validation";
import { storeOptions, restoreOptions } from "./shared/services/store";

applyMassage();

const $replacementText =
  document.getElementById("replacement_text") as HTMLTextAreaElement;
const $ignoreSelectors = document.getElementById(
  "ignore_selectors"
) as HTMLTextAreaElement;

document.addEventListener("DOMContentLoaded", async () => {
  const { replacementText, ignoreSelectors } = await restoreOptions();
  $replacementText.value = replacementText.toString();
  $ignoreSelectors.value = ignoreSelectors.toString();
});

$replacementText.addEventListener("input", (e) => {
  const { value } = e.target as HTMLTextAreaElement;
  storeOptions({ replacementText: value });
});

$ignoreSelectors.addEventListener("input", (e) => {
  const { value } = e.target as HTMLTextAreaElement;
  const isValid = value
    .trim()
    .split("\n")
    .every((selector) => isValidCSSSelector(selector));
  if (isValid) {
    $ignoreSelectors.closest("div")!.classList.remove("has-error");
    storeOptions({ ignoreSelectors: value });
  } else {
    $ignoreSelectors.closest("div")!.classList.add("has-error");
  }
});
