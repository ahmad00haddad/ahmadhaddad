// Site content changes rarely, so one answer is shared by every component and page for a few
// minutes instead of being requested again on each page change.
const TTL_MS = 5 * 60_000;
const store = new Map<string, { at: number; result: Promise<unknown> }>();

/** Returns the rows, or null when the request failed (failures are not kept). */
export function cachedQuery<T>(
  key: string,
  run: () => PromiseLike<{ data: T | null; error: unknown }>,
): Promise<T | null> {
  const hit = store.get(key);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.result as Promise<T | null>;

  const forget = () => {
    if (store.get(key)?.result === result) store.delete(key);
  };
  const result: Promise<T | null> = Promise.resolve(run()).then(
    ({ data, error }) => {
      if (error || !data) {
        forget();
        return null;
      }
      return data;
    },
    () => {
      forget();
      return null;
    },
  );
  store.set(key, { at: Date.now(), result });
  return result;
}

/** Called when leaving the admin panel, so edits show on the site straight away. */
export function clearContentCache() {
  store.clear();
}
