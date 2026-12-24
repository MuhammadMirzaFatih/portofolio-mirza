"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image, { ImageProps } from "next/image";

/**
 * Hook that respects the user's OS/browser reduced-motion preference.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}

type RevealVariant = "fade-up" | "slide-left" | "slide-right" | "scale-in";

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

/**
 * Lightweight scroll-reveal wrapper using IntersectionObserver and spring easing.
 */
export function Reveal({
  children,
  variant = "fade-up",
  delay = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const hiddenClass: Record<RevealVariant, string> = {
    "fade-up": "opacity-0 translate-y-6",
    "slide-left": "opacity-0 -translate-x-6",
    "slide-right": "opacity-0 translate-x-6",
    "scale-in": "opacity-0 scale-[0.96]",
  };

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible && !reducedMotion ? `${delay}ms` : "0ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all duration-700 will-change-transform ${
        visible || reducedMotion
          ? "opacity-100 translate-x-0 translate-y-0 scale-100"
          : hiddenClass[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface CountUpNumberProps {
  end: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  duration?: number;
  className?: string;
}

/**
 * Counts up a verified numeric metric when scrolled into view.
 */
export function CountUpNumber({
  end,
  decimals = 0,
  prefix = "",
  suffix = "",
  locale = "id-ID",
  duration = 950,
  className = "",
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setValue(end);
      setStarted(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [end, reducedMotion]);

  useEffect(() => {
    if (!started || reducedMotion) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(end * eased);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(end);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, end, duration, reducedMotion]);

  const formatted = value.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export interface SlidingTabOption<T extends string> {
  id: T;
  label: string;
  count?: number;
}

interface SlidingTabsProps<T extends string> {
  tabs: SlidingTabOption<T>[];
  activeTab: T;
  onChange: (id: T) => void;
  ariaLabel: string;
}

/**
 * Filter tab group with a spring-eased sliding active background pill.
 */
export function SlidingTabs<T extends string>({
  tabs,
  activeTab,
  onChange,
  ariaLabel,
}: SlidingTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({
    left: 6,
    width: 0,
  });

  const updateIndicator = useCallback(() => {
    const activeBtn = buttonRefs.current[activeTab];
    const container = containerRef.current;
    if (activeBtn && container) {
      setIndicator({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
      });
    }
  }, [activeTab]);

  useEffect(() => {
    updateIndicator();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateIndicator);
      return () => window.removeEventListener("resize", updateIndicator);
    }

    const ro = new ResizeObserver(updateIndicator);
    ro.observe(container);
    window.addEventListener("resize", updateIndicator);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateIndicator);
    };
  }, [updateIndicator, tabs]);

  return (
    <div className="flex mb-8 sm:mb-10 overflow-x-auto no-scrollbar pb-1 px-1">
      <div
        ref={containerRef}
        role="tablist"
        aria-label={ariaLabel}
        className="relative inline-flex items-center gap-1 p-1 sm:p-1.5 rounded-2xl bg-navy-900/90 border border-slate-800 shadow-lg mx-auto"
      >
        <span
          aria-hidden="true"
          style={{
            transform: `translateX(${indicator.left - 6}px)`,
            width: `${indicator.width}px`,
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="absolute top-1 bottom-1 sm:top-1.5 sm:bottom-1.5 left-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 shadow-cyan-glow transition-all duration-300 pointer-events-none"
        />

        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                buttonRefs.current[tab.id] = el;
              }}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={`relative z-10 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-sm font-semibold whitespace-nowrap transition-colors duration-200 btn-squeeze min-h-[38px] sm:min-h-[40px] flex items-center gap-1 sm:gap-1.5 ${
                isActive
                  ? "text-navy-950 font-bold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <span>{tab.label}</span>
              {typeof tab.count === "number" && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                    isActive
                      ? "bg-navy-950/15 text-navy-950"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * FLIP layout animation hook for smooth card repositioning when filtering grids.
 */
export function useFlipGrid(triggerKey: string) {
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());
  const prevRects = useRef<Map<string, DOMRect>>(new Map());
  const hasInteracted = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  const registerItem = useCallback((id: string) => {
    return (el: HTMLElement | null) => {
      if (el) {
        itemRefs.current.set(id, el);
      } else {
        itemRefs.current.delete(id);
      }
    };
  }, []);

  const capturePositions = useCallback(() => {
    hasInteracted.current = true;
    const map = new Map<string, DOMRect>();
    itemRefs.current.forEach((el, id) => {
      map.set(id, el.getBoundingClientRect());
    });
    prevRects.current = map;
  }, []);

  useLayoutEffect(() => {
    if (!hasInteracted.current || reducedMotion) return;

    itemRefs.current.forEach((el, id) => {
      const oldRect = prevRects.current.get(id);
      const newRect = el.getBoundingClientRect();

      if (oldRect) {
        const dx = oldRect.left - newRect.left;
        const dy = oldRect.top - newRect.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          el.style.transition = "none";
          el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
          void el.offsetHeight;
          el.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
          el.style.transform = "translate3d(0, 0, 0)";
        }
      } else {
        el.style.transition = "none";
        el.style.opacity = "0";
        el.style.transform = "scale(0.96) translateY(10px)";
        void el.offsetHeight;
        el.style.transition =
          "opacity 360ms cubic-bezier(0.22, 1, 0.36, 1), transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
        el.style.opacity = "1";
        el.style.transform = "scale(1) translateY(0)";
      }
    });
  }, [triggerKey, reducedMotion]);

  return { registerItem, capturePositions };
}

/**
 * Next.js Image wrapper with loading shimmer skeleton until loaded.
 */
export function ShimmerImage({
  className = "",
  alt,
  onLoad,
  ...props
}: ImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-navy-900 overflow-hidden"
        >
          <div className="w-full h-full animate-shimmer bg-gradient-to-r from-navy-900 via-slate-800/70 to-navy-900 bg-[length:200%_100%]" />
        </div>
      )}
      <Image
        alt={alt}
        {...props}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={`${className} transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}

