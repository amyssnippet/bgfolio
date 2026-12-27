"use client";

import { useEffect, useRef, useState } from "react";

const CODE: Record<string, string> = { V: "...-", U: "..-", "3": "...--", B: "-...", G: "--." };
const UNIT = 0.085;

export default function Morse({ sign }: { sign: string }) {
  const [active, setActive] = useState(-1);
  const audio = useRef<AudioContext | null>(null);
  const timers = useRef<number[]>([]);

  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    audio.current?.close();
    audio.current = null;
    setActive(-1);
  };

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      audio.current?.close();
    },
    [],
  );

  const play = () => {
    const ctx = new AudioContext();
    audio.current = ctx;
    const tone = ctx.createOscillator();
    const gain = ctx.createGain();
    tone.frequency.value = 620;
    gain.gain.value = 0;
    tone.connect(gain).connect(ctx.destination);
    tone.start();

    let t = 0.1;
    [...sign].forEach((letter, i) => {
      timers.current.push(window.setTimeout(() => setActive(i), t * 1000));
      for (const mark of CODE[letter]) {
        const length = mark === "." ? UNIT : UNIT * 3;
        gain.gain.setTargetAtTime(0.15, ctx.currentTime + t, 0.004);
        gain.gain.setTargetAtTime(0, ctx.currentTime + t + length, 0.004);
        t += length + UNIT;
      }
      t += UNIT * 2;
    });
    timers.current.push(window.setTimeout(stop, t * 1000));
  };

  return (
    <div className="morse">
      <p className="sr-only">{sign}</p>
      <div className="morse-sign" aria-hidden="true">
        {[...sign].map((letter, i) => (
          <span key={i} data-active={i === active}>
            {letter}
            <i>
              {[...CODE[letter]].map((mark, j) => (
                <b key={j} className={mark === "." ? "dot" : "dash"} />
              ))}
            </i>
          </span>
        ))}
      </div>
      <button type="button" className="button" onClick={active < 0 && !audio.current ? play : stop}>
        {active < 0 ? "Play in Morse code" : "Stop"}
      </button>
    </div>
  );
}
