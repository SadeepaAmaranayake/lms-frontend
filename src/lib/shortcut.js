const IS_MAC =
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/** Keyboard hint for the command palette, matched to the user's platform. */
export const SHORTCUT_LABEL = IS_MAC ? "⌘K" : "Ctrl K";
