"use client";

import { type ReactNode, useRef, useState } from "react";

type Tip = { x: number; y: number; value: string; label: string };

/**
 * Hover and keyboard-focus tooltip for chart marks. Any descendant with data-tip-value and
 * data-tip-label shows a tooltip; values lead, labels follow. Text is rendered as text, never HTML.
 */
export function ChartTooltip({ children }: { children: ReactNode }) {
  const [tip, setTip] = useState<Tip | null>(null);
  const box = useRef<HTMLDivElement>(null);

  const show = (el: Element | null, x?: number, y?: number) => {
    const mark = el?.closest<HTMLElement>("[data-tip-value]");
    const root = box.current;
    if (!mark || !root) return setTip(null);
    const r = root.getBoundingClientRect();
    const m = mark.getBoundingClientRect();
    setTip({
      x: (x ?? m.left + m.width / 2) - r.left,
      y: (y ?? m.top) - r.top,
      value: mark.dataset.tipValue ?? "",
      label: mark.dataset.tipLabel ?? "",
    });
  };

  return (
    <div
      ref={box}
      className="relative"
      onPointerMove={(e) => show(e.target as Element, e.clientX, e.clientY)}
      onPointerLeave={() => setTip(null)}
      onFocus={(e) => show(e.target)}
      onBlur={() => setTip(null)}
    >
      {children}
      {tip && (
        <div
          role="tooltip"
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[calc(100%+10px)] rounded-lg border border-black/10 bg-white px-3 py-2 text-left shadow-lg"
          style={{ left: tip.x, top: tip.y }}
        >
          <p className="text-base font-semibold text-[#191919]">{tip.value}</p>
          <p className="text-xs text-[#666666]">{tip.label}</p>
        </div>
      )}
    </div>
  );
}
