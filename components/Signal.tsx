"use client";

import { useEffect, useRef, useState } from "react";
import { H, W, path } from "@/lib/signal";

const REST = 36;

export default function Signal() {
  const [start, setStart] = useState(92);
  const frame = useRef(0);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const began = performance.now();
    const step = (now: number) => {
      const t = still ? 1 : Math.min(1, Math.max(0, (now - began - 400) / 1800));
      const eased = 1 - (1 - t) ** 3;
      setStart(92 + (REST - 92) * eased);
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const m = (start / 100) * W;

  return (
    <figure className="signal">
      <div className="signal-plot">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <path className="trace-before" d={path(0, m, m)} />
          <path className="trace-after" d={path(m, W, m)} />
          <line className="signal-mark" x1={m} x2={m} y1="0" y2={H} />
        </svg>
        <input
          type="range"
          min={0}
          max={100}
          step="any"
          value={start}
          aria-label="When the response begins"
          aria-valuetext={`${Math.round(start)}% of the way through`}
          onChange={(e) => {
            cancelAnimationFrame(frame.current);
            setStart(Number(e.target.value));
          }}
        />
      </div>
      <figcaption>
        An illustration of my PhD topic: an ear-worn device that detects stress and responds with
        sound. Drag the slider to change when the response begins.
      </figcaption>
    </figure>
  );
}
