"use client";

import type { ReactNode } from "react";
import { patents } from "@/data/resume";
import { CometCard } from "./aceternity/comet-card";

// Line drawings of each invention, in the same order as the data.
const drawings: ReactNode[] = [
  <>
    <path d="M100 172C44 150 34 84 100 28c66 56 56 122 0 144ZM100 172V52M100 142 68 116M100 142l32-26M100 112 72 88M100 112l28-24M100 84 84 68M100 84l16-16" />
    <path className="mark" d="M22 50V22h28M150 22h28v28M178 150v28h-28M50 178H22v-28M22 100h156" />
  </>,
  <>
    <path d="M52 92h96l-10 82H62ZM40 92h120M78 128h44v46M78 128v46M70 78h60M76 78l-6 14M124 78l6 14" />
    <path className="mark" d="M100 66c-18-14-4-26-2-42 12 10 22 26 2 42ZM88 174c-4-14 8-18 12-32 6 14 16 18 12 32" />
  </>,
  <>
    <path d="M74 60v80a26 26 0 0 0 52 0V52a19 19 0 0 0-38 0v82a12 12 0 0 0 24 0V64" />
    <path className="mark" d="M38 30v140M32 30h12M32 170h12M62 184h76M62 178v12M138 178v12" />
  </>,
];

export default function Patents() {
  return (
    <ul className="patents">
      {patents.map((p, i) => (
        <li key={p.number}>
          <CometCard rotateDepth={12} translateDepth={8}>
            <article className="patent">
              <svg viewBox="0 0 200 200" aria-hidden="true">
                {drawings[i]}
              </svg>
              <h3>{p.title}</h3>
              <p>{p.office}</p>
              <p className="patent-foot">
                <span>{p.status}</span>
                <span>No. {p.number}</span>
              </p>
            </article>
          </CometCard>
        </li>
      ))}
    </ul>
  );
}
