import { useEffect, useMemo, useRef, useState } from "react";
import { RING_WORK, type WorkType } from "./data";

type Filter = "all" | WorkType;

/**
 * 3D ring carousel of projects. Rotates on its own, can be dragged, clicked,
 * or stepped with the arrow buttons / keyboard. Animation runs in a rAF loop
 * that writes transforms directly (no React re-render per frame).
 */
export default function PortfolioRing() {
  const [filter, setFilter] = useState<Filter>("all");
  const items = useMemo(() => (filter === "all" ? RING_WORK : RING_WORK.filter((w) => w.type === filter)), [filter]);
  const [front, setFront] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const api = useRef({ goTo: (_i: number) => {}, step: (_d: number) => {} });
  const [radius, setRadius] = useState(500);

  const n = items.length;
  const stepDeg = 360 / n;

  // Radius depends on card width (CSS var) and count.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const calc = () => {
      const cw = parseFloat(getComputedStyle(stage).getPropertyValue("--cw")) || 240;
      setRadius(Math.round(cw / 2 / Math.tan(Math.PI / n)) + (n < 8 ? 70 : 34));
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, [n]);

  useEffect(() => {
    const stage = stageRef.current, ring = ringRef.current;
    if (!stage || !ring) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0, vel = 0, target: number | null = null;
    let dragging = false, hover = false, moved = 0, lastX = 0, lastFront = -1, visible = true, raf = 0;

    const frontIndex = () => ((Math.round(-angle / stepDeg) % n) + n) % n;
    const goTo = (i: number) => {
      let tg = -i * stepDeg;
      while (tg - angle > 180) tg -= 360;
      while (tg - angle < -180) tg += 360;
      target = tg;
      vel = 0;
    };
    api.current = { goTo, step: (d) => goTo((frontIndex() + d + n) % n) };

    const paint = () => {
      ring.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`;
      for (let i = 0; i < n; i++) {
        const c = cardsRef.current[i];
        if (!c) continue;
        const a = ((i * stepDeg + angle) * Math.PI) / 180;
        const f = (Math.cos(a) + 1) / 2;
        c.style.opacity = (0.15 + 0.85 * Math.pow(f, 1.6)).toFixed(3);
      }
      const fi = frontIndex();
      if (fi !== lastFront) {
        if (lastFront >= 0) cardsRef.current[lastFront]?.classList.remove("front");
        cardsRef.current[fi]?.classList.add("front");
        lastFront = fi;
        setFront(fi);
      }
    };
    const tick = () => {
      if (visible && !dragging) {
        if (target !== null) {
          const d = target - angle;
          angle += d * 0.09;
          if (Math.abs(d) < 0.05) { angle = target; target = null; }
        } else {
          angle += vel;
          vel *= 0.93;
          if (!hover && !reduce && Math.abs(vel) < 0.05) angle -= 0.07;
        }
        paint();
      }
      raf = requestAnimationFrame(tick);
    };

    const onEnter = () => { hover = true; };
    const onLeave = () => { hover = false; };
    const onDown = (e: PointerEvent) => {
      dragging = true; moved = 0; lastX = e.clientX; target = null; vel = 0;
      stage.classList.add("dragging");
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      moved += Math.abs(dx);
      angle += dx * 0.22;
      vel = dx * 0.22;
      paint();
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove("dragging");
      if (moved >= 6 && Math.abs(vel) < 0.4) goTo(frontIndex());
    };
    // Suppress the click that ends a drag.
    const onClickCapture = (e: MouseEvent) => { if (moved >= 6) { e.stopPropagation(); e.preventDefault(); } };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo((frontIndex() - 1 + n) % n); }
      if (e.key === "ArrowRight") { e.preventDefault(); goTo((frontIndex() + 1) % n); }
    };

    stage.addEventListener("pointerenter", onEnter);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("click", onClickCapture, true);
    stage.addEventListener("keydown", onKey);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; });
    io.observe(stage);

    paint();
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      stage.removeEventListener("pointerenter", onEnter);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("click", onClickCapture, true);
      stage.removeEventListener("keydown", onKey);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [n, stepDeg, radius, items]);

  const cur = items[front] ?? items[0];

  return (
    <>
      <div className="gd-tabs" role="group" aria-label="Filter projects">
        {(["all", "logo", "website"] as Filter[]).map((f) => (
          <button key={f} type="button" className="gd-tab" aria-pressed={filter === f} onClick={() => { setFilter(f); setFront(0); }}>
            {f === "all" ? "All work" : f === "logo" ? "Logos" : "Websites"}
          </button>
        ))}
      </div>

      <div
        ref={stageRef}
        className="gd-ring-stage"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Portfolio carousel. Use the left and right arrow keys to browse."
      >
        <div className="gd-ring" ref={ringRef}>
          {items.map((it, i) => (
            <button
              key={`${filter}-${it.title}`}
              ref={(el) => { cardsRef.current[i] = el; }}
              type="button"
              className={`gd-rcard ${it.type}`}
              aria-label={`${it.title}, ${it.category}`}
              style={{ transform: `rotateY(${i * stepDeg}deg) translateZ(${radius}px)` }}
              onClick={() => api.current.goTo(i)}
            >
              <span className="gd-rshot gd-cut">
                <img src={it.image} alt="" draggable={false} loading="lazy" />
                <span className="gd-rtype">{it.type === "logo" ? "Logo" : "Website"}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="gd-ring-floor" aria-hidden="true" />
      </div>

      <div className="gd-ring-bar">
        <button className="gd-hexbtn" type="button" aria-label="Previous project" onClick={() => api.current.step(-1)}>←</button>
        <div className="gd-ring-cap" aria-live="polite">
          <span className="gd-ring-tag">{cur.type === "logo" ? "Logo design" : "Website design"}</span>
          <strong>{cur.title}</strong>
          <span className="gd-ring-sub">{cur.category} · {front + 1} / {n}</span>
        </div>
        <button className="gd-hexbtn" type="button" aria-label="Next project" onClick={() => api.current.step(1)}>→</button>
      </div>
    </>
  );
}
