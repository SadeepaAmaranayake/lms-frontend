/**
 * Tenant brand accent presets. Every value is a vetted constant: the
 * switcher only ever applies an id from this allowlist, never raw CSS.
 */
export const BRAND_PRESETS = [
  { id: "cobalt", name: "Studio Cobalt", brand: "#1e46d6", hover: "#1738b0", soft: "#eef2ff", border: "#c7d2fe" },
  { id: "forest", name: "Academy Forest", brand: "#146c43", hover: "#0f5132", soft: "#ecfdf3", border: "#bbf7d0" },
  { id: "ochre", name: "Editorial Ochre", brand: "#9a4d0b", hover: "#7c3d08", soft: "#fffbeb", border: "#fde68a" },
  { id: "carbon", name: "Studio Carbon", brand: "#111214", hover: "#2a2d34", soft: "#efefeb", border: "#d4d4ce" },
];

const STORAGE_KEY = "lms-brand-preset";
const DEFAULT_ID = "cobalt";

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
