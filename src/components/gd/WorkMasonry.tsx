import { useEffect, useState } from "react";
import { WORK, type WorkItem, type WorkType } from "./data";
import { useTilt } from "./ui";

type Filter = "all" | WorkType;

function Card({ item, index, onOpen }: { item: WorkItem; index: number; onOpen: () => void }) {
  const ref = useTilt<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      type="button"
      className={`gd-mcard gd-cut ${item.type}`}
      style={{ ["--d" as string]: `${(index * 0.06).toFixed(2)}s` }}
      onClick={onOpen}
      aria-label={`View ${item.title}, ${item.category}`}
    >
      <img src={item.image} alt="" loading="lazy" />
      <span className="ov">
        <em>{item.type === "logo" ? "Logo design" : "Website design"}</em>
        <strong>{item.title}</strong>
        <span>{item.category}</span>
      </span>
    </button>
  );
}

/** Filterable masonry grid with 3D tilt cards and a lightbox preview. */
export default function WorkMasonry() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<WorkItem | null>(null);
  const list = filter === "all" ? WORK : WORK.filter((w) => w.type === filter);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);

  return (
    <>
      <div className="gd-tabs" role="group" aria-label="Filter portfolio">
        {(["all", "logo", "website"] as Filter[]).map((f) => (
          <button key={f} type="button" className="gd-tab" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f === "all" ? `All work (${WORK.length})` : f === "logo" ? "Logos" : "Websites"}
          </button>
        ))}
      </div>
      <div className="gd-masonry" key={filter}>
        {list.map((it, i) => <Card key={it.title} item={it} index={i} onOpen={() => setOpen(it)} />)}
      </div>

      {open && (
        <div className="gd-lightbox" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <div className="gd-lightbox-inner gd-cut-lg" onClick={(e) => e.stopPropagation()}>
            <div className="gd-lightbox-bar">
              <div><strong>{open.title}</strong><span>{open.category}</span></div>
              <button className="gd-lightbox-close" type="button" aria-label="Close preview" onClick={() => setOpen(null)} autoFocus>✕</button>
            </div>
            <img src={open.image} alt={`${open.title} ${open.type === "logo" ? "logo" : "website"}`} />
          </div>
        </div>
      )}
    </>
  );
}
