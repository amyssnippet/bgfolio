"use client";

import { useState } from "react";

export default function CopyEmail({ address }: { address: string }) {
  const [state, setState] = useState("Copy");
  return (
    <button
      type="button"
      className="copy"
      aria-label={`${state} ${address}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(address);
          setState("Copied");
        } catch {
          setState("Select and copy");
        }
        setTimeout(() => setState("Copy"), 2000);
      }}
    >
      {state}
    </button>
  );
}
