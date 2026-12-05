import { useLayoutEffect, type RefObject } from "react";

/**
 * Site-wide motion layer:
 *  - reveal-on-scroll (with stagger) for the selectors below
 *  - count-up numbers once they scroll into view
 *  - 3D tilt + glare on cards (mouse only)
 *  - scroll progress bar, cursor spotlight on navy bands, light parallax
 * Content is fully visible without JS; `gd-motion` is only added here.
 */
const REVEAL: [selector: string, variant: string][] = [
  [".gd-sec-head > *", "up"],
  [".gd-svc", "left"],
  [".gd-stat", "up"],
  [".gd-feat:not(.flip) > .gd-feat-media", "flipL"],
  [".gd-feat.flip > .gd-feat-media", "flipR"],
  [".gd-feat-body", "up"],
  [".gd-feat > .gd-gallery", "flipR"],
  [".gd-feat > .gd-map", "flipR"],
  [".gd-dcard", "tilt"],
  [".gd-pcard", "tilt"],
  [".gd-mini", "tilt"],
  [".gd-gitem", "tilt"],
  [".gd-qfeat", "zoom"],
  [".gd-timeline > li", "up"],
  [".gd-faq-side", "left"],
  [".gd-faq-list details", "up"],
  [".gd-split-left > *", "up"],
  [".gd-split-right", "right"],
  [".gd-guar > div", "up"],
  [".gd-article > section", "up"],
  [".gd-legal-aside", "left"],
  [".gd-band-row > *", "up"],
  [".gd-tabs", "up"],
  [".gd-ring-stage", "zoom"],
  [".gd-ring-bar", "up"],
  [".gd-foot-row", "up"],
  [".gd-seg", "up"],
  [".gd-cform", "up"],
  [".gd-next", "right"],
  [".gd-note-center", "up"],
  [".gd-footer-cols > div", "up"],
  [".gd-ribbons", "zoom"],
];
const TILT = ".gd-dcard, .gd-pcard, .gd-mini, .gd-qfeat, .gd-feat-media";
const COUNT = ".gd-stat-num, .gd-qmetric .big";

export function useGdMotion(rootRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const cleanups: (() => void)[] = [];
    const timers: number[] = [];

    /* ---------- count-up ---------- */
    const counted = new WeakSet<Element>();
    const countUp = (el: Element) => {
      if (counted.has(el) || reduce) return;
      counted.add(el);
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let node: Text | null = null;
      while (walker.nextNode()) { const t = walker.currentNode as Text; if (/\d/.test(t.data)) { node = t; break; } }
      if (!node) return;
      const m = node.data.match(/^(\D*)(\d[\d,]*)(.*)$/s);
      if (!m) return;
      const [, pre, numStr, post] = m;
      const target = parseInt(numStr.replace(/,/g, ""), 10);
      if (!target || target < 2) return;
      const textNode = node;
      const start = performance.now(), dur = 1400;
      const step = (now: number) => {
        const p = Math.min((now - start) / dur, 1);
        const v = Math.round(target * (1 - Math.pow(1 - p, 3)));
        textNode.data = pre + (numStr.includes(",") ? v.toLocaleString("en-US") : String(v)) + post;
        if (p < 1) requestAnimationFrame(step);
      };
      textNode.data = pre + "0" + post;
      requestAnimationFrame(step);
    };

    /* ---------- tilt ---------- */
    const tilted = new WeakSet<HTMLElement>();
    const bindTilt = (el: HTMLElement) => {
      if (reduce || !finePointer || tilted.has(el)) return;
      tilted.add(el);
      el.setAttribute("data-tilt", "");
      const glare = document.createElement("span");
      glare.className = "gd-glare";
      glare.setAttribute("aria-hidden", "true");
      el.appendChild(glare);
      const max = el.matches(".gd-feat-media, .gd-qfeat") ? 5 : 9;
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const b = el.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
        el.classList.add("tilting");
        el.style.transform = `perspective(1000px) rotateX(${((0.5 - y) * max).toFixed(2)}deg) rotateY(${((x - 0.5) * max).toFixed(2)}deg) translateZ(6px)`;
        el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      };
      const leave = () => { el.classList.remove("tilting"); el.style.transform = ""; };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); glare.remove(); });
    };

    /* ---------- reveal ---------- */
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target as HTMLElement;
        io.unobserve(el);
        el.classList.add("is-in");
        el.querySelectorAll(COUNT).forEach(countUp);
        if (el.matches(COUNT)) countUp(el);
        const delay = parseFloat(el.style.getPropertyValue("--rd") || "0") * 1000;
        // Hand the element back to its normal styles (hover transitions, tilt) once revealed.
        timers.push(window.setTimeout(() => {
          el.removeAttribute("data-r");
          el.classList.remove("is-in");
          el.style.removeProperty("--rd");
          if (el.matches(TILT)) bindTilt(el);
        }, delay + 1000));
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    const countIo = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { countIo.unobserve(en.target); countUp(en.target); } });
    }, { threshold: 0.4 });

    const seen = new WeakSet<Element>();
    const mark = (scope: ParentNode) => {
      REVEAL.forEach(([sel, variant]) => {
        const list = Array.from(scope.querySelectorAll<HTMLElement>(sel));
        if (scope instanceof HTMLElement && scope.matches(sel)) list.unshift(scope);
        const perParent = new Map<Element | null, number>();
        list.forEach((el) => {
          if (seen.has(el) || el.closest(".gd-hero, .gd-subhero, .gd-mcard, .gd-promo")) return;
          seen.add(el);
          if (reduce) { if (el.matches(TILT)) bindTilt(el); return; }
          const i = perParent.get(el.parentElement) ?? 0;
          perParent.set(el.parentElement, i + 1);
          el.setAttribute("data-r", variant);
          el.style.setProperty("--rd", `${Math.min(i, 6) * 0.09}s`);
          io.observe(el);
        });
      });
      scope.querySelectorAll(COUNT).forEach((el) => { if (!el.closest("[data-r]")) countIo.observe(el); });
    };

    if (!reduce) root.classList.add("gd-motion");
    mark(root);

    const mo = new MutationObserver((muts) => {
      muts.forEach((m) => m.addedNodes.forEach((n) => { if (n instanceof HTMLElement) mark(n); }));
    });
    mo.observe(root, { childList: true, subtree: true });

    /* ---------- progress bar, parallax, spotlight ---------- */
    const bar = root.querySelector<HTMLElement>(".gd-progress");
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar?.style.setProperty("--p", String(max > 0 ? Math.min(window.scrollY / max, 1) : 0));
        if (!reduce) {
          root.querySelectorAll<HTMLElement>("[data-px]").forEach((el) => {
            const speed = parseFloat(el.dataset.px || "0.15");
            el.style.translate = `0 ${(window.scrollY * speed).toFixed(1)}px`;
          });
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const onPointer = (e: PointerEvent) => {
      const band = (e.target as Element | null)?.closest?.(".gd-navband") as HTMLElement | null;
      if (!band) return;
      const b = band.getBoundingClientRect();
      band.style.setProperty("--mx", `${e.clientX - b.left}px`);
      band.style.setProperty("--my", `${e.clientY - b.top}px`);
      const scene = band.querySelector<HTMLElement>(".gd-prism-tilt");
      if (scene && !reduce) {
        scene.style.setProperty("--ty", `${(((e.clientX - b.left) / b.width) - 0.5) * 24}deg`);
        scene.style.setProperty("--tx", `${(0.5 - ((e.clientY - b.top) / b.height)) * 18}deg`);
      }
    };
    if (finePointer) root.addEventListener("pointermove", onPointer);

    return () => {
      io.disconnect(); countIo.disconnect(); mo.disconnect();
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", onScroll);
      root.removeEventListener("pointermove", onPointer);
      cleanups.forEach((c) => c());
    };
  }, [rootRef]);
}
