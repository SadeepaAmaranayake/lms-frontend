import { YEAR, pad } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * Masked text reveal. Strings are split into words so each line wraps
 * naturally and every word rises out of its own clipping mask.
 */
export function RevealText({
  as: Tag = "span",
  children,
  delay = 0,
  stagger = 45,
  className,
}) {
  if (typeof children !== "string") {
    return (
      <Tag className={className}>
        <span className="reveal-mask">
          <span className="reveal-inner" style={{ "--reveal-delay": `${delay}ms` }}>
            {children}
          </span>
        </span>
      </Tag>
    );
  }

  const words = children.split(/\s+/).filter(Boolean);

  return (
    <Tag className={className}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            <span className="reveal-mask">
              <span
                className="reveal-inner"
                style={{ "--reveal-delay": `${delay + index * stagger}ms` }}
              >
                {word}
              </span>
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}

export function FadeRise({ as: Tag = "div", delay = 0, className, style, children, ...props }) {
  return (
    <Tag
      className={cn("fade-rise", className)}
      style={{ "--reveal-delay": `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function Meta({ as: Tag = "p", className, children }) {
  return <Tag className={cn("meta", className)}>{children}</Tag>;
}

/** Locked-aspect-ratio media frame. */
export function Media({ src, alt, ratio = "aspect-[4/5]", delay = 0, className, children }) {
  return (
    <div
      className={cn("media w-full", ratio, className)}
      style={{ "--reveal-delay": `${delay}ms` }}
    >
      {src ? <img src={src} alt={alt} loading="lazy" /> : children}
    </div>
  );
}

/**
 * Page opener: metadata rule, oversized display title, stone lede.
 * Asymmetric 12-column grid — index on the left, title spans the rest.
 */
export function PageIntro({ index, eyebrow, title, description, aside, action }) {
  return (
    <header className="rhythm-b">
      <FadeRise className="flex items-baseline justify-between gap-6 border-b border-foreground pb-3">
        <Meta className="text-foreground">
          {index ? `${index} — ` : ""}
          {eyebrow}
        </Meta>
        <Meta>{aside ?? `${pad(new Date().getMonth() + 1)} / ${YEAR}`}</Meta>
      </FadeRise>

      <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:gap-6">
        <RevealText
          as="h1"
          className="display text-5xl sm:text-6xl md:col-span-9 lg:text-7xl xl:text-8xl"
        >
          {title}
        </RevealText>

        {(description || action) && (
          <FadeRise
            delay={250}
            className="flex flex-col gap-6 md:col-span-4 md:col-start-9 md:row-start-2 md:mt-4"
          >
            {description && (
              <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                {description}
              </p>
            )}
            {action}
          </FadeRise>
        )}
      </div>
    </header>
  );
}

/**
 * Editorial section: hairline rule, label column (3/12) and content (9/12).
 * tone="obsidian" inverts it into a full-bleed dark gallery band.
 */
export function Section({ index, label, note, children, className, contentClassName, tone }) {
  const obsidian = tone === "obsidian";

  return (
    <section
      className={cn(
        "rhythm-y grid gap-10 md:grid-cols-12 md:gap-6",
        obsidian
          ? "obsidian bleed"
          : "border-t border-border",
        className,
      )}
    >
      <div className="md:col-span-3">
        <Meta className="text-foreground">
          {index ? `${index} / ` : ""}
          {label}
        </Meta>
        {note && <Meta className="mt-2 normal-case tracking-normal">{note}</Meta>}
      </div>
      <div className={cn("min-w-0 md:col-span-9", contentClassName)}>{children}</div>
    </section>
  );
}

/** Large figure for statistics: charcoal rule above, mono label, display number. */
export function Figure({ label, value, note, delay = 0 }) {
  return (
    <FadeRise delay={delay} className="border-t border-foreground pt-4">
      <Meta>{label}</Meta>
      <p className="display mt-6 text-6xl tabular-nums md:text-7xl">{value}</p>
      {note && <p className="mt-4 text-sm text-muted-foreground">{note}</p>}
    </FadeRise>
  );
}

const TAG_TONES = {
  success: { tag: "border-success-border bg-success-soft text-success", marker: "bg-success-dot" },
  warning: { tag: "border-warning-border bg-warning-soft text-warning", marker: "bg-warning-dot" },
  danger: { tag: "border-danger-border bg-danger-soft text-danger", marker: "bg-danger-dot" },
  info: { tag: "border-info-border bg-info-soft text-info", marker: "bg-info-dot" },
  ink: { tag: "border-ink bg-surface-subtle text-ink", marker: "bg-ink" },
  neutral: { tag: "border-hairline bg-transparent text-stone", marker: "border border-stone bg-transparent" },
};

/* Backwards-compatible aliases. */
const TONE_ALIASES = { alert: "danger", brand: "info", hollow: "neutral" };

/**
 * Semantic status tag: 1px border, soft tint, 6px square marker, mono caps.
 * tone: success | warning | danger (alert) | info (brand) | ink | neutral (hollow)
 */
export function Tag({ children, tone = "neutral", className }) {
  const styles = TAG_TONES[TONE_ALIASES[tone] ?? tone] ?? TAG_TONES.neutral;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border px-2 py-1 font-mono text-[11px] uppercase tracking-[0.06em] whitespace-nowrap",
        styles.tag,
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 shrink-0", styles.marker)} />
      {children}
    </span>
  );
}
