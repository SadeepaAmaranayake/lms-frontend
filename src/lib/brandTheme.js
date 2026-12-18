/**
 * Tenant brand accent presets. Every value is a vetted constant: the
 * switcher only ever applies an id from this allowlist, never raw CSS.
 */
export const BRAND_PRESETS = [
  { id: "navy", name: "Academic Navy", brand: "#01415d", hover: "#012f44", soft: "#eef6fa", border: "#c5dfec", highlight: "#0ea5b7" },
  { id: "cobalt", name: "Studio Cobalt", brand: "#1e46d6", hover: "#1738b0", soft: "#eef2ff", border: "#c7d2fe", highlight: "#3b82f6" },
  { id: "forest", name: "Academy Forest", brand: "#146c43", hover: "#0f5132", soft: "#ecfdf3", border: "#bbf7d0", highlight: "#16a34a" },
  { id: "carbon", name: "Studio Slate", brand: "#1e293b", hover: "#0f172a", soft: "#f1f5f9", border: "#cbd5e1", highlight: "#475569" },
];

const STORAGE_KEY = "lms-brand-preset";
const DEFAULT_ID = "navy";

function findPreset(presetId) {
  return BRAND_PRESETS.find((preset) => preset.id === presetId) ?? null;
}

export function getBrandPresetId() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return findPreset(saved) ? saved : DEFAULT_ID;
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
    return DEFAULT_ID;
  }
}

export function applyBrandPreset(presetId) {
  const preset = findPreset(presetId) ?? findPreset(DEFAULT_ID);
  const root = document.documentElement.style;

  root.setProperty("--brand", preset.brand);
  root.setProperty("--brand-hover", preset.hover);
  root.setProperty("--brand-soft", preset.soft);
  root.setProperty("--brand-border", preset.border);
  root.setProperty("--brand-highlight", preset.highlight);

  try {
    localStorage.setItem(STORAGE_KEY, preset.id);
  } catch {
    // Theme still applies for this session.
  }

  return preset.id;
}

export function applySavedBrandTheme() {
  applyBrandPreset(getBrandPresetId());
}
