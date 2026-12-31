"use client";

import { CSSProperties, PointerEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";

import { artGroups } from "../constants/constants";
import { track } from "../lib/track";

const all = artGroups.flatMap((g) => g.pieces.map((p) => ({ ...p, medium: g.label })));

// Positions in the album: 0 cover, 1 inside cover, then the art, a last page and the back cover.
const FIRST = 2;
const LAST = FIRST + all.length + 1;

// Wide screens show two pages side by side, phones one. `turned` is how many sheets lie on the left.
const layout = (wide: boolean) =>
  wide
    ? {
        sheets: (LAST + 1) / 2,
        max: (LAST + 1) / 2,
        faces: (sheet: number) => [sheet * 2, sheet * 2 + 1],
        toTurned: (at: number) => Math.ceil(at / 2),
        toPosition: (turned: number) => Math.min(turned * 2, LAST),
      }
    : {
        sheets: all.length + 2,
        max: all.length + 1,
        faces: (sheet: number) => [sheet === 0 ? 0 : sheet === all.length + 1 ? LAST : sheet + 1, null],
        toTurned: (at: number) => (at === 0 ? 0 : Math.max(1, Math.min(at - 1, all.length + 1))),
        toPosition: (turned: number) => (turned === 0 ? 0 : turned === all.length + 1 ? LAST : turned + 1),
      };

const WIDE = "(min-width: 801px)";
const useWide = () =>
  useSyncExternalStore(
    (changed) => {
      const query = window.matchMedia(WIDE);
      query.addEventListener("change", changed);
      return () => query.removeEventListener("change", changed);
    },
    () => window.matchMedia(WIDE).matches,
    () => true
  );

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Loads the large picture first, so it is ready to grow; gives up waiting on slow connections.
const load = (index: number) => {
  const img = new window.Image();
  img.src = all[index].src;
  return Promise.race([img.decode().catch(() => {}), new Promise((done) => setTimeout(done, 700))]);
};

// Runs a change as an animated transition where the browser can, or at once where it can't.
const animate = (change: () => void) => {
  if (!document.startViewTransition || reduced()) {
    change();
    return Promise.resolve();
  }
  const transition = document.startViewTransition(change);
  transition.ready.catch(() => {}); // skipped by a newer one
  return transition.finished.catch(() => {});
};

export const ArtBook = () => {
  const wide = useWide();
  const { sheets, max, faces, toTurned, toPosition } = layout(wide);
  const [at, setAt] = useState(FIRST);
  const [still, setStill] = useState(false); // moves pages without the animation
  const [open, setOpen] = useState<number | null>(null);
  const book = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const mats = useRef<(HTMLSpanElement | null)[]>([]);
  const drag = useRef<{ x: number; time: number; sheet: HTMLElement | null; by: number; share: number } | null>(null);

  const turned = toTurned(at);
  const showing = wide ? [turned * 2 - 1, turned * 2] : [toPosition(turned)];
  const pictures = showing.map((p) => p - FIRST).filter((i) => i >= 0 && i < all.length);
  const piece = open === null ? null : all[open];
  const turn = (by: number) => setAt(toPosition(Math.max(0, Math.min(max, turned + by))));

  // The album waits closed below the screen and opens when it is scrolled into view.
  useEffect(() => {
    const el = book.current;
    if (!el || reduced() || el.getBoundingClientRect().top < window.innerHeight) return;
    setAt(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setAt((now) => now || FIRST);
      },
      { threshold: 0.55 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (open === null) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Dragging: the page follows the finger, then falls to the nearer side.
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.by) {
      if (Math.abs(dx) < 8) return;
      d.by = dx < 0 ? 1 : -1;
      const index = d.by === 1 ? turned : turned - 1;
      d.sheet = index >= 0 && index < max ? e.currentTarget.querySelector<HTMLElement>(`[data-sheet="${index}"]`) : null;
      e.currentTarget.setPointerCapture(e.pointerId); // also stops the drag from counting as a click
      if (d.sheet) d.sheet.dataset.held = "";
    }
    const page = e.currentTarget.clientWidth / (wide ? 2 : 1);
    d.share = Math.max(0, Math.min(1, (-dx * d.by) / (page * (wide ? 1.7 : 1))));
    d.sheet?.style.setProperty("--turn", `${-180 * (d.by === 1 ? d.share : 1 - d.share)}deg`);
  };
  const drop = (cancelled: boolean) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.sheet) return;
    const flick = Date.now() - d.time < 300 && d.share > 0.06;
    const go = !cancelled && (flick || d.share > 0.3);
    delete d.sheet.dataset.held;
    void d.sheet.offsetWidth; // so it animates from where it was let go
    d.sheet.style.setProperty("--turn", `${(d.by === 1) === go ? -180 : 0}deg`);
    if (go) turn(d.by);
  };

  const show = async (index: number) => {
    track("view_art", { button_location: "art", art_title: all[index].title, art_medium: all[index].medium });
    await load(index);
    const mat = mats.current[index];
    if (mat) mat.style.viewTransitionName = "artwork";
    animate(() => {
      if (mat) mat.style.viewTransitionName = "";
      flushSync(() => setOpen(index));
      if (!dialog.current?.open) dialog.current?.showModal();
    });
  };

  const close = async () => {
    if (open === null) return;
    let mat: HTMLSpanElement | null = null;
    await animate(() => {
      dialog.current?.close();
      // leave the album at the picture that was open
      flushSync(() => {
        setStill(true);
        if (!pictures.includes(open)) setAt(open + FIRST);
        setOpen(null);
      });
      mat = mats.current[open];
      if (mat) mat.style.viewTransitionName = "artwork";
    });
    if (mat) (mat as HTMLSpanElement).style.viewTransitionName = "";
    setStill(false);
  };

  const step = async (by: number) => {
    if (open === null) return;
    const next = (open + by + all.length) % all.length;
    await load(next);
    if (dialog.current?.open) animate(() => flushSync(() => setOpen(next)));
  };

  const face = (position: number | null, side: "front" | "back") => {
    if (position === null) return <div className="face back" aria-hidden="true" />;
    const index = position - FIRST;
    const p = all[index];
    const near = Math.abs(position - at) <= 5;
    const hidden = !showing.includes(position);
    if (position === 0) {
      return (
        <div className={`face cover ${side}`} inert={hidden}>
          <p>My art album</p>
          <i />
        </div>
      );
    }
    if (position === LAST) return <div className={`face cover ${side}`} inert={hidden}><i /></div>;
    return (
      <div className={`face ${side}`} inert={hidden}>
        {position === 1 && <p className="note">Paintings, sketches and crafts I made by hand.</p>}
        {position === LAST - 1 && <p className="note">The next page is still drying.</p>}
        {p && (
          <button type="button" onClick={() => show(index)} aria-haspopup="dialog" aria-label={`View ${p.title}`} style={{ "--ratio": p.width / p.height } as CSSProperties}>
            <span className="corners">
              <span className="mat" ref={(el) => { mats.current[index] = el; }}>
                {near && <Image src={p.src} alt={p.title} fill sizes="(max-width: 800px) 85vw, 480px" draggable={false} />}
              </span>
            </span>
            <span className="caption">{p.title}<small>{p.medium}</small></span>
          </button>
        )}
      </div>
    );
  };

  return (
    <section id="art">
      <div className="wrap">
        <div className="art-head">
          <h2 data-paint="">Art</h2>
          <p className="large">Swipe or drag a page to turn it. Choose a picture to see it up close.</p>
        </div>

        <div className="album">
          <div className="tabs" role="group" aria-label="Go to">
            {artGroups.map((g) => {
              const first = all.findIndex((p) => p.medium === g.label);
              const current = pictures.some((i) => all[i].medium === g.label);
              return <button key={g.id} type="button" aria-pressed={current} onClick={() => setAt(first + FIRST)}>{g.label}</button>;
            })}
          </div>

          <div
            ref={book}
            className="book"
            role="group"
            aria-label="Art album"
            data-still={still || undefined}
            data-end={turned === 0 ? "front" : wide && turned === max ? "back" : undefined}
            onPointerDown={(e) => { if (e.button === 0 && !drag.current) drag.current = { x: e.clientX, time: Date.now(), sheet: null, by: 0, share: 0 }; }}
            onPointerMove={move}
            onPointerUp={() => drop(false)}
            onPointerCancel={() => drop(true)}
            onPointerLeave={() => { if (!drag.current?.by) drag.current = null; }}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") turn(-1);
              if (e.key === "ArrowRight") turn(1);
            }}
          >
            {Array.from({ length: sheets }, (_, i) => {
              const [front, back] = faces(i);
              const left = i < turned;
              return (
                <div key={i} data-sheet={i} data-left={left || undefined} className="sheet" style={{ "--turn": left ? "-180deg" : "0deg", "--z": `${(left ? i : sheets - i) * 0.4}px` } as CSSProperties}>
                  {face(front, "front")}
                  {face(back, "back")}
                </div>
              );
            })}
          </div>

          <div className="pager">
            <button type="button" onClick={() => turn(-1)} disabled={turned === 0}>Previous page</button>
            <p aria-live="polite">
              {pictures.length ? `${pictures.map((i) => i + 1).join(" and ")} of ${all.length}` : turned === 0 ? "Cover" : "The end"}
            </p>
            <button type="button" onClick={() => turn(1)} disabled={turned === max}>Next page</button>
          </div>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label={piece?.title}
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        {piece && (
          <>
            <Image key={piece.src} src={piece.src} alt={piece.title} width={piece.width} height={piece.height} unoptimized loading="eager" />
            <div className="bar">
              <p aria-live="polite">{piece.title}</p>
              <button type="button" onClick={() => step(-1)}>Previous</button>
              <button type="button" onClick={() => step(1)}>Next</button>
              <button type="button" onClick={close}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
};
