export type Options = {
  replacementText: string;
  ignoreSelectors: string;
};

const DEFAULT_VALUES: Readonly<Options> = Object.freeze({
  replacementText:
    "01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789",
  ignoreSelectors: "button\niframe",
});

export async function restoreOptions(): Promise<Options> {
  const { replacementText, ignoreSelectors } = await chrome.storage.sync.get<
    Partial<Options>
  >(Object.keys(DEFAULT_VALUES) as (keyof Options)[]);
  return {
    replacementText: replacementText || DEFAULT_VALUES.replacementText,
    ignoreSelectors: ignoreSelectors || DEFAULT_VALUES.ignoreSelectors,
  };
}

export async function storeOptions(
  options: Partial<Options>,
): Promise<Options> {
  await chrome.storage.sync.set(options);
  return restoreOptions();
}

const LEGACY_REPLACEMENT_KEY = "replacemetText";

/** Move the value saved under the old misspelled key to `replacementText`. */
export async function migrateLegacyOptions(): Promise<void> {
  const legacy = await chrome.storage.sync.get(LEGACY_REPLACEMENT_KEY);
  const value = legacy[LEGACY_REPLACEMENT_KEY];
  if (value === undefined) {
    return;
  }
  const current = await chrome.storage.sync.get("replacementText");
  if (current.replacementText === undefined) {
    await chrome.storage.sync.set({ replacementText: value });
  }
  await chrome.storage.sync.remove(LEGACY_REPLACEMENT_KEY);
}
