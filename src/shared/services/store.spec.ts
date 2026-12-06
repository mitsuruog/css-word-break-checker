import { migrateLegacyOptions } from "./store";

function mockStorage(initial: Record<string, unknown>) {
  const data = { ...initial };
  (globalThis as unknown as { chrome: unknown }).chrome = {
    storage: {
      sync: {
        get: async (key: string) => (key in data ? { [key]: data[key] } : {}),
        set: async (items: Record<string, unknown>) => Object.assign(data, items),
        remove: async (key: string) => { delete data[key]; },
      },
    },
  };
  return data;
}

describe("migrateLegacyOptions", () => {
  test("moves the legacy key to the new key", async () => {
    const data = mockStorage({ replacemetText: "abc" });
    await migrateLegacyOptions();
    expect(data).toEqual({ replacementText: "abc" });
  });

  test("does not overwrite an existing new value", async () => {
    const data = mockStorage({ replacemetText: "old", replacementText: "new" });
    await migrateLegacyOptions();
    expect(data).toEqual({ replacementText: "new" });
  });

  test("does nothing without a legacy value", async () => {
    const data = mockStorage({});
    await migrateLegacyOptions();
    expect(data).toEqual({});
  });
});
