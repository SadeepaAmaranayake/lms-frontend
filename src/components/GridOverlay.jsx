import { useEffect, useState } from "react";

/**
 * Development aid: Shift+G toggles the 12-column grid and 8px baseline,
 * aligned to the same gutters as the page frame.
 */
export default function GridOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      const typing = event.target.closest?.("input, textarea, select, [contenteditable]");
      if (!typing && event.shiftKey && event.key.toLowerCase() === "g") {
        setVisible((current) => !current);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!import.meta.env.DEV || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100]"
      style={{
        backgroundImage: "linear-gradient(to bottom, rgb(17 17 17 / 0.06) 1px, transparent 1px)",
        backgroundSize: "100% var(--baseline)",
      }}
    >
      <div className="mx-auto grid h-full max-w-[1400px] grid-cols-12 gap-6 px-5 sm:px-10 lg:px-16">
        {Array.from({ length: 12 }, (_, index) => (
          <div key={index} className="h-full bg-[rgb(180_35_24_/_0.05)]">
            <span className="meta block pt-16 text-center text-destructive">{String(index + 1).padStart(2, "0")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
