import { Check } from "lucide-react";
import { useRef, useState } from "react";
import FormField from "../components/FormField";
import PageHeader from "../components/PageHeader";
import { Meta } from "../components/editorial";
import { BRAND_PRESETS, applyBrandPreset, getBrandPresetId } from "@/lib/brandTheme";

function Card({ index, title, children }) {
  return (
    <section className="surface-card">
      <h2 className="meta border-b border-hairline px-6 py-3.5 text-ink">
        {index} / {title}
      </h2>
      <div className="p-6">{children}</div>
    </section>
  );
}

function BrandPicker() {
  const [activeId, setActiveId] = useState(getBrandPresetId);
  const optionRefs = useRef([]);

  function choose(presetId) {
    setActiveId(applyBrandPreset(presetId));
  }

  // Radio-group keyboard pattern: arrows move selection and focus together.
  function handleKeyDown(event, index) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const nextIndex = (index + step + BRAND_PRESETS.length) % BRAND_PRESETS.length;
    choose(BRAND_PRESETS[nextIndex].id);
    optionRefs.current[nextIndex]?.focus();
  }

  return (
    <>
      <p id="brand-picker-label" className="max-w-xl text-sm text-stone">
        Choose the accent used for primary buttons, active navigation and focus rings. It applies instantly and is
        saved on this device.
      </p>

      <div
        role="radiogroup"
        aria-labelledby="brand-picker-label"
        className="mt-5 grid grid-cols-2 gap-px border border-hairline bg-hairline lg:grid-cols-4"
      >
        {BRAND_PRESETS.map((preset, index) => {
          const active = preset.id === activeId;
          return (
            <button
              key={preset.id}
              ref={(node) => {
                optionRefs.current[index] = node;
              }}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              onClick={() => choose(preset.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`flex min-h-11 items-center gap-3 border p-4 text-left transition-colors duration-150 ${
                active ? "border-brand bg-brand-soft" : "border-transparent bg-surface hover:bg-surface-subtle"
              }`}
            >
              {/* Swatch colour comes from the vetted preset constant, never user input. */}
              <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center" style={{ background: preset.brand }}>
                {active && <Check size={14} strokeWidth={2} className="text-white" />}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-ink">{preset.name}</span>
                <span className="block font-mono text-[11px] text-stone uppercase">{preset.brand}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 border border-dashed border-hairline bg-paper p-4">
        <Meta>Live preview</Meta>
        <span className="btn pointer-events-none" aria-hidden="true">
          Primary button
        </span>
        <span
          aria-hidden="true"
          className="flex min-h-10 items-center gap-3 border-l-2 border-brand bg-brand-soft px-3 text-sm font-medium text-brand"
        >
          <span className="font-mono text-[11px]">01</span>
          Active nav item
        </span>
      </div>
    </>
  );
}

export default function Settings() {
  const [saved, setSaved] = useState(false);

  function handleSave(event) {
    event.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div>
      <PageHeader
        eyebrow="Preferences"
        title="Settings"
        description="Workspace branding, the sample teacher profile and class defaults."
      />

      <div className="mt-6 space-y-6">
        <Card index="01" title="Workspace branding">
          <BrandPicker />
        </Card>

        <form onSubmit={handleSave} className="space-y-6">
          <Card index="02" title="Teacher profile">
            <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
              <FormField label="Teacher name" defaultValue="Nimal Perera" className="sm:col-span-2" />
              <FormField label="Contact number" defaultValue="077 000 0000" />
              <FormField label="Subject" defaultValue="Your subject" />
            </div>
          </Card>

          <Card index="03" title="Class defaults">
            <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
              <FormField label="Default monthly fee" defaultValue="LKR 2,000" />
            </div>
            <div className="mt-6 flex flex-col gap-4 border-t border-hairline pt-5 sm:flex-row sm:items-center">
              <button type="submit" className="btn self-start">
                Save changes
              </button>
              {saved && (
                <p
                  role="status"
                  className="border border-l-2 border-success-border border-l-success bg-success-soft px-4 py-2.5 text-sm text-success"
                >
                  Saved temporarily — changes reset when the page reloads.
                </p>
              )}
            </div>
          </Card>
        </form>
      </div>
    </div>
  );
}
