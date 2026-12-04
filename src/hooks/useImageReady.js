import { useCallback, useState } from "react";

/**
 * Tracks whether an <img> has finished loading, for swapping a skeleton out,
 * and whether it could not be loaded at all, for swapping a dummy in.
 *
 * Details this exists to get right:
 *
 * - A cached image can already be complete before React attaches `onLoad`,
 *   so the ref callback checks `complete` rather than waiting for an event
 *   that will never fire (and a complete image with no width is a broken one).
 * - A failed image also counts as ready. A skeleton that waits for a load
 *   that never comes is a placeholder the visitor can never get past; `failed`
 *   tells the caller to show a stand-in picture instead.
 * - An empty `src` (an asset the site does not have) is a failure from the start.
 */
export const useImageReady = (src) => {
  const [state, setState] = useState("loading");
  const missing = src !== undefined && !src;

  const ref = useCallback((node) => {
    if (!node?.complete) return;
    setState(node.naturalWidth > 0 ? "ready" : "failed");
  }, []);

  const onLoad = useCallback(() => setState("ready"), []);
  const onError = useCallback(() => setState("failed"), []);

  const failed = missing || state === "failed";
  return {
    ready: failed || state === "ready",
    failed,
    imageProps: { ref, onLoad, onError },
  };
};
